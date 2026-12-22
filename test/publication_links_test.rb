require 'minitest/autorun'
require 'liquid'
require 'bibtex'
require 'nokogiri'

class PublicationLinksTest < Minitest::Test
  def setup
    root = File.expand_path('..', __dir__)
    @catalog = BibTeX::Bibliography.parse(File.read(File.join(root, '_bibliography', 'papers.bib')))
    layout = File.read(File.join(root, '_layouts', 'bib.liquid'))
    @links = Liquid::Template.parse(layout.match(/<div class="links">.*?<\/div>/m)[0])
  end

  def test_requested_arxiv_links_are_rendered
    {
      'jiang2025financialsentimentanalysisusing' => '2306.02136',
      'zeng2025tamingsqlcomplexityllmbased' => '2506.09359',
      'Zeng2026affinerh' => '2611.09978',
      'Zeng2026submersionnonflatness' => '2612.02522',
      'gu2026wastewater' => '2612.21545',
      'Zeng2026geometricgroupoids' => '2609.28220'
    }.each do |key, identifier|
      assert_link render_entry(key), "https://arxiv.org/abs/#{identifier}", 'arXiv'
    end
  end

  def test_hexagon_preprints_use_the_versioned_record_and_pdf
    [
      ['Zeng2026rotationcommutator', '2612.04966v1', 'rotation-commutator'],
      ['Zeng2026cohesivektheory', '2612.05325v1', 'cohesive-k-theory'],
      ['Zeng2026homotopydescent', '2612.05664v1', 'homotopy-descent'],
      ['Zeng2026smoothsumsofsquares', '2612.05692v1', 'smooth-sums-of-squares'],
      ['Zeng2026intervalflatness', '2612.05748v1', 'interval-flatness'],
      ['Zeng2026simultaneoustraces', '2612.05917v1', 'baum-connes-assembly'],
      ['Zeng2026freeactions', '2612.05919v1', 'baum-connes-assembly'],
      ['Zeng2026compactsubgroups', '2612.05918v1', 'baum-connes-assembly']
    ].each do |key, identifier, slug|
      links = render_entry(key)
      assert_link links, "https://hexagonmath.org/#{identifier}", 'Hexagon'
      assert_link links, "https://hexagonmath.org/pdf/#{identifier}", 'PDF'
      assert_link links, "/blog/2026/#{slug}/", 'Blog'
      assert_empty links.css('a[href*="arxiv.org"]')
    end
  end

  def test_planar_projection_preprint_has_arxiv_pdf_and_blog_links
    key = 'Zeng2026planarprojection'
    links = render_entry(key)
    assert_equal 'higher-geometry', @catalog[key][:research_area].to_s
    assert_link links, 'https://arxiv.org/abs/2612.35466', 'arXiv'
    assert_link links, 'https://arxiv.org/pdf/2612.35466', 'PDF'
    assert_link links, '/blog/2026/planar-projection/', 'Blog'
  end

  def test_working_manuscripts_have_distinct_local_pdfs_and_no_conflicting_status
    drafts = @catalog['@*[research_area=working-manuscripts]']
    refute_empty drafts
    paths = drafts.map do |draft|
      assert_nil draft[:arxiv], draft.key
      refute_equal 'In preparation', draft[:abbr].to_s, draft.key
      refute_empty draft[:subject].to_s, draft.key
      refute_empty draft[:abstract].to_s, draft.key
      path = File.expand_path("../assets/pdf/#{draft[:pdf]}", __dir__)
      assert File.file?(path), "Missing reader PDF for #{draft.key}"
      path
    end
    assert_equal paths.uniq, paths
  end

  def test_zerotuning_has_its_workshop_openreview_link
    assert_link render_entry('han2025zerotuning'), 'https://openreview.net/forum?id=THSbsRWy9v', 'OpenReview'
  end

  def test_waterrag_has_a_journal_link_and_keeps_its_doi
    links = render_entry('zhai2026waterrag')
    assert_link links, 'https://pubs.acs.org/doi/10.1021/acs.est.5c15806', 'Journal'
    assert_link links, 'https://doi.org/10.1021/acs.est.5c15806', 'DOI'
  end

  def test_unprovided_resource_links_are_not_guessed
    links = render_links({ 'eprint' => 'In preparation', 'url' => 'https://example.org/' })
    assert_empty links.css('a')
  end

  def test_thesis_keeps_its_distinct_arxiv_and_dissertation_links
    links = render_entry('upenn2022derived')
    assert_link links, 'https://arxiv.org/abs/2210.05856', 'arXiv'
    assert_link links, 'https://repository.upenn.edu/handle/20.500.14332/31917', 'Dissertation'
  end

  def test_openreview_query_parameters_are_escaped_in_html
    url = 'https://openreview.net/forum?id=paper&noteId=review'
    output = @links.render!('entry' => { 'openreview' => url }, 'type' => 'misc')
    assert_includes output, 'id=paper&amp;noteId=review'
    assert_link Nokogiri::HTML.fragment(output), url, 'OpenReview'
  end

  private

  def render_entry(key)
    entry = @catalog[key]
    refute_nil entry, "Missing bibliography entry #{key}"
    fields = entry.fields.transform_keys(&:to_s).transform_values(&:to_s)
    render_links(fields, entry.type.to_s)
  end

  def render_links(entry, type = 'misc')
    Nokogiri::HTML.fragment(@links.render!('entry' => entry, 'type' => type))
  end

  def assert_link(document, url, label)
    links = document.css('a').select { |link| link['href'] == url }
    assert_equal 1, links.length, "Expected one #{label} link to #{url}"
    assert_equal label, links.first.text.strip
  end
end
