// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-research",
          title: "Research",
          description: "Publications, preprints and working manuscripts, organized by subject.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "A growing collection of your cool projects.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-code",
          title: "code",
          description: "Open-source tools for AI agents and mathematical research by Andy Zeng.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "This is a description of the page. You can modify it in &#39;_pages/cv.md&#39;. You can also change or remove the top pdf download button.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Teaching materials and course notes from my experience as an instructor and teaching assistant at the University of Pennsylvania.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-people",
          title: "people",
          description: "Collaborators, mentors, and colleagues",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "dropdown-bookshelf",
              title: "bookshelf",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/books/";
              },
            },{id: "dropdown-blog",
              title: "blog",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/blog/";
              },
            },{id: "dropdown-code",
              title: "code",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/repositories/";
              },
            },{id: "post-lean-relay-and-the-proof-that-went-stale",
        
          title: "Lean Relay and the proof that went stale",
        
        description: "Moving a zero from one side of a sum to the other changes which proof Lean accepts. A one-line example shows why I keep the source with an agent’s answer.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/lean-relay/";
          
        },
      },{id: "post-what-can-the-baum-connes-map-miss",
        
          title: "What can the Baum–Connes map miss?",
        
        description: "Every entry of an averaging matrix tends to zero as the matrix grows. Its rank stays one. Three preprints explore what this distinction means for index theory.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/baum-connes-assembly/";
          
        },
      },{id: "post-two-functions-on-the-plane-and-a-hundred-relations",
        
          title: "Two functions on the plane and a hundred relations",
        
        description: "How a family of smooth solutions to one equation detects nonflatness of the projection from three-dimensional space onto the plane.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/planar-projection/";
          
        },
      },{id: "post-one-finite-list-of-relations-for-every-parameter",
        
          title: "One finite list of relations for every parameter",
        
        description: "A two-term equation illustrates why the projection onto a line gives a flat extension of smooth function rings. What changes over a plane?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/interval-flatness/";
          
        },
      },{id: "post-why-four-smooth-squares-suffice-on-an-interval",
        
          title: "Why four smooth squares suffice on an interval",
        
        description: "How to join two representations of a nonnegative function while keeping their squared length exact, even near zeros of infinite order.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/smooth-sums-of-squares/";
          
        },
      },{id: "post-how-far-is-the-identity-from-a-smoothing-operator",
        
          title: "How far is the identity from a smoothing operator?",
        
        description: "On the circle the distance is exactly one. Why can a homotopy equivalence still descend from a single Banach completion?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/homotopy-descent/";
          
        },
      },{id: "post-two-flat-connections-on-the-same-line",
        
          title: "Two flat connections on the same line",
        
        description: "A three-dimensional algebra has the cohomology of a point. Why do its cohesive modules give two independent K-classes?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/cohesive-k-theory/";
          
        },
      },{id: "post-following-the-flattest-plane-on-s-s",
        
          title: "Following the flattest plane on S² × S²",
        
        description: "How a rotation along a flat torus helps track the plane of least sectional curvature as the metric changes.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/rotation-commutator/";
          
        },
      },{id: "post-from-terminal-to-powerpoint-with-m365-copilot-api",
        
          title: "From terminal to PowerPoint with m365-copilot-api",
        
        description: "Follow one Microsoft 365 Copilot task from the terminal through Cowork, OneDrive, and a local PowerPoint file.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/m365-copilot-api/";
          
        },
      },{id: "post-how-claude-code-talks-to-github-copilot",
        
          title: "How Claude Code talks to GitHub Copilot",
        
        description: "How the local proxy streams a model reply back to Claude Code, and what November’s measurements tell us about the time a turn takes.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/claude-code-on-copilot/";
          
        },
      },{id: "post-how-proof-search-chooses-the-next-lemma",
        
          title: "How Proof Search chooses the next lemma",
        
        description: "A worked example in functional analysis shows how a proof graph keeps track of alternative routes, a missing bound, and the precise role of completeness.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/proof-search/";
          
        },
      },{id: "post-how-deep-think-audits-a-proof-that-almost-works",
        
          title: "How Deep Think audits a proof that almost works",
        
        description: "A moving peak exposes a gap in a compactness argument. Deep Think keeps the original proof, the counterexample, and the next question together.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/deep-think/";
          
        },
      },{id: "post-waterbert-turning-water-treatment-literature-into-structured-evidence",
        
          title: "WaterBERT: turning water-treatment literature into structured evidence",
        
        description: "Our new preprint introduces a domain-adapted encoder for water-treatment literature mining and knowledge-enhanced retrieval.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/waterbert-water-treatment-literature/";
          
        },
      },{id: "post-superconnections-on-transversely-holomorphic-foliations",
        
          title: "Superconnections on transversely holomorphic foliations",
        
        description: "A finite superconnection model for derived coherent sheaves, connecting de Rham geometry, Dolbeault geometry, and monodromy.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/superconnections-transversely-holomorphic-foliations/";
          
        },
      },{id: "post-higher-riemann-hilbert-correspondence-for-regular-foliations",
        
          title: "Higher Riemann-Hilbert correspondence for regular foliations",
        
        description: "From flat leafwise superconnections to smooth higher parallel transport, with a local-to-global descent theorem.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/higher-riemann-hilbert-regular-foliations/";
          
        },
      },{id: "post-waterrag-grounding-wastewater-decisions-in-scientific-evidence",
        
          title: "WaterRAG: grounding wastewater decisions in scientific evidence",
        
        description: "Our ES&amp;T paper combines a wastewater knowledge base with retrieval and iterative agents to support technical questions and literature reviews.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/waterrag-wastewater-net-zero/";
          
        },
      },{id: "post-higher-pseudodifferential-calculus-and-index-theory",
        
          title: "Higher Pseudodifferential Calculus and Index Theory",
        
        description: "Some new results of my upcoming preprint *Higher geometric stacks on singular foliations*.A discussion on constructing elliptic theory for holonomy coherence objects using cosimplicial diagrams and derived geometry.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/new-blog-post/";
          
        },
      },{id: "post-taming-sql-complexity-when-do-two-queries-mean-the-same-thing",
        
          title: "Taming SQL complexity: when do two queries mean the same thing?",
        
        description: "Our ICML NewInML poster examines SQL equivalence, practical user intent, and the trade-offs of using language models as evaluators.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/taming-sql-equivalence/";
          
        },
      },{id: "post-zerotuning-improving-language-models-through-the-initial-token",
        
          title: "ZeroTuning: improving language models through the initial token",
        
        description: "Our MOSS workshop paper studies a training-free way to improve language models by adjusting attention to the initial token.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/zerotuning-initial-token-attention/";
          
        },
      },{id: "post-a-joke-about-the-math-department-39-s-funding-cuts",
        
          title: "A joke about the math department&#39;s funding cuts.",
        
        description: "A joke about the math department&#39;s funding cuts.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/joke/";
          
        },
      },{id: "post-deepseek-r1-0528-upgraded-open-source-ai-model-raises-the-bar-in-reasoning-and-code-generation",
        
          title: 'DeepSeek R1-0528 Upgraded Open-Source AI Model Raises the Bar in Reasoning and Code... <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.open("https://huggingface.co/deepseek-ai/DeepSeek-R1-0528", "_blank");
          
        },
      },{id: "post-hodge-filtration-on-singular-foliations",
        
          title: "Hodge filtration on singular foliations",
        
        description: "We consider the Hodge filtration on the $L_{\infty}$-algebroid associated to a singular foliation",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/hodge/";
          
        },
      },{id: "post-pqvc-web3-weekly-report",
        
          title: "PQVC Web3 Weekly Report",
        
        description: "Penn Quaker Venture Club(PQVC) Web3 Weekly Research Report",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/PQVC-Blockchain/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-finbert-and-lstm-studying-stock-movements-through-financial-news",
        
          title: "FinBERT and LSTM: studying stock movements through financial news",
        
        description: "Our financial sentiment study combines an existing FinBERT model with time-series learning, based on work completed in November 2022.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/finbert-financial-sentiment/";
          
        },
      },{id: "post-talk-at-purdue-topology-seminar",
        
          title: "Talk at Purdue Topology Seminar",
        
        description: "I gave a talk [Lie infinity groupoids and algebroids in singular foliations](https://sites.google.com/view/purduetopologyseminar/home/past-talks) at Purdue Topology Seminar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/purdue/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-talk-at",
        
          title: "Talk at",
        
        description: "I gave a talk at UNYTS 2022",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/UNYTS/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "post-talk-at-penn-deformation-theory-seminar",
        
          title: "Talk at Penn Deformation Theory Seminar",
        
        description: "I gave a talk [*Lie infinity groupoids and algebroids in singular foliations*](https://www.math.upenn.edu/events/lie-infinity-groupoids-and-algebroids-singular-foliations) at Penn Deformation Theory Seminar.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/deformation/";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "books-the-elegant-universe",
          title: 'The Elegant Universe',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_elegant_universe/";
            },},{id: "books-love-and-math-the-heart-of-hidden-reality",
          title: 'Love and Math: The Heart of Hidden Reality',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/love_and_math/";
            },},{id: "books-higher-topos-theory",
          title: 'Higher Topos Theory',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/higher_topos_theory/";
            },},{id: "books-the-shape-of-inner-space-string-theory-and-the-geometry-of-the-universe-39-s-hidden-dimensions",
          title: 'The Shape of Inner Space: String Theory and the Geometry of the Universe&amp;#39;s...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/shape_of_inner_space/";
            },},{id: "books-中国建筑史-history-of-chinese-architecture",
          title: '中国建筑史 (History of Chinese Architecture)',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/history_of_chinese_architecture/";
            },},{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "books-warped-passages-unraveling-the-mysteries-of-the-universe-39-s-hidden-dimensions",
          title: 'Warped Passages: Unraveling the Mysteries of the Universe&amp;#39;s Hidden Dimensions',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/warped_passages/";
            },},{id: "books-the-road-to-reality",
          title: 'The Road to Reality',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_road_to_reality/";
            },},{id: "books-the-three-body-problem",
          title: 'The Three-Body Problem',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_three_body_problem/";
            },},{id: "books-the-last-stargazers-the-enduring-story-of-astronomy-39-s-vanishing-explorers",
          title: 'The Last Stargazers: The Enduring Story of Astronomy&amp;#39;s Vanishing Explorers',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_last_stargazers/";
            },},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-transcend-ai-in-penn-i-corp-sparkles-smile-our-project-aims-to-create-an-ai-driven-platform-designed-to-enhance-the-efficiency-and-precision-of-decision-making-for-primary-care-pediatricians-with-a-focus-on-identifying-potential-rare-genetic-disease-cases-see-more-details-at-transcend-ai-page-from-penn-center-for-innovation",
          title: 'Transcend AI in Penn I-CORP! :sparkles: :smile: Our project aims to create an...',
          description: "",
          section: "News",},{id: "news-preprint-higher-riemann-hilbert-correspondence-for-foliations-is-on-arxiv-now-this-is-still-the-old-version-from-2021-and-will-be-significantly-updated-soon",
          title: 'Preprint Higher Riemann-Hilbert correspondence for foliations is on Arxiv now! This is still...',
          description: "",
          section: "News",},{id: "news-launched-quiver-an-infinite-canvas-for-math-research-organize-ideas-visualize-concepts-and-collaborate-seamlessly",
          title: '🚀 Launched Quiver — an infinite canvas for math research! Organize ideas, visualize...',
          description: "",
          section: "News",},{id: "news-released-quantum-loop-a-spec-driven-autonomous-development-loop-for-claude-code-it-features-structured-prd-generation-dependency-dag-execution-for-parallel-isolated-worktrees-two-stage-review-gates-and-the-iron-law-verification-to-ensure-high-quality-ai-coding-with-no-unverified-completion-claims-great-for-making-sure-ai-agents-don-t-drift-from-your-requirements",
          title: '🚀 Released Quantum-Loop — a spec-driven autonomous development loop for Claude Code. It...',
          description: "",
          section: "News",},{id: "news-released-soliton-a-risk-adaptive-multi-agent-pr-review-tool-for-claude-code-amp-amp-cursor-soliton-deploys-7-specialized-review-agents-out-of-the-box-correctness-security-hallucination-test-quality-consistency-cross-file-impact-and-historical-context-using-a-mix-of-claude-3-5-sonnet-amp-amp-opus-to-catch-bugs-security-flaws-and-ai-hallucinations-in-parallel-best-of-all-it-adapts-its-risk-dispatch-based-on-commit-complexity-test-coverage-gaps-and-sensitive-file-changes",
          title: '🚀 Released Soliton — a risk-adaptive multi-agent PR review tool for Claude Code...',
          description: "",
          section: "News",},{id: "news-launched-the-quiver-math-research-agent-vs-code-extension-your-ai-powered-research-assistant-brings-branching-dialogues-rag-knowledge-retrieval-across-arxiv-nlab-wikipedia-and-paper-writing-directly-into-your-ide-use-the-math-chat-participant-for-quick-queries-or-the-research-studio-panel-for-deep-multi-agent-exploration-with-specialized-math-personas-algebraist-logician-topologist-etc",
          title: '🚀 Launched the Quiver Math Research Agent VS Code extension! Your AI-powered research...',
          description: "",
          section: "News",},{id: "news-launched-deep-think-a-research-skill-that-saves-the-sources-argument-and-open-questions-for-each-proof-attempt-walk-through-a-proof-audit",
          title: 'Launched Deep Think, a research skill that saves the sources, argument, and open...',
          description: "",
          section: "News",},{id: "news-launched-proof-search-a-skill-that-tracks-competing-proof-strategies-and-helps-choose-the-next-lemma-to-tackle-explore-a-proof-graph",
          title: 'Launched Proof Search, a skill that tracks competing proof strategies and helps choose...',
          description: "",
          section: "News",},{id: "news-our-new-waterbert-preprint-is-on-arxiv-domain-adapted-language-models-for-water-treatment-literature-mining-with-knowledge-enhanced-retrieval-through-waterkers-read-the-blog-post-or-visit-the-project-page",
          title: 'Our new WaterBERT preprint is on arXiv: domain-adapted language models for water-treatment literature...',
          description: "",
          section: "News",},{id: "news-launched-claude-code-on-copilot-as-an-independent-project-its-local-proxy-connects-claude-code-to-github-copilot-follow-a-request-through-the-proxy",
          title: 'Launched Claude Code on Copilot as an independent project. Its local proxy connects...',
          description: "",
          section: "News",},{id: "news-launched-m365-copilot-api-a-command-line-client-for-microsoft-365-copilot-that-can-review-code-and-create-office-files-see-how-a-prompt-becomes-a-powerpoint-slide",
          title: 'Launched m365-copilot-api, a command-line client for Microsoft 365 Copilot that can review code...',
          description: "",
          section: "News",},{id: "news-my-new-preprint-on-hexagon-proposes-a-metric-of-positive-sectional-curvature-on-s-s-how-the-rotation-commutator-works",
          title: 'My new preprint on Hexagon proposes a metric of positive sectional curvature on...',
          description: "",
          section: "News",},{id: "news-my-new-preprint-topological-k-theory-of-cohesive-modules-is-on-hexagon-how-can-two-flat-connections-on-the-same-line-give-different-k-classes",
          title: 'My new preprint, Topological K-theory of cohesive modules, is on Hexagon. How can...',
          description: "",
          section: "News",},{id: "news-i-released-lean-relay-a-tool-for-routing-lean-4-proof-tasks-to-specialist-agents-and-checking-the-results-locally-why-does-moving-a-zero-change-the-proof",
          title: 'I released Lean Relay, a tool for routing Lean 4 proof tasks to...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{id: "projects-ai-powered-codebase-analysis",
          title: 'AI-Powered Codebase Analysis',
          description: "Enhancing software readability and understanding through intelligent analysis",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ai-codebase-analysis/";
            },},{id: "projects-derived-geometry-and-higher-categories",
          title: 'Derived Geometry and Higher Categories',
          description: "Derived and homotopical methods in complex and smooth geometry",
          section: "Projects",handler: () => {
              window.location.href = "/projects/derived-geometry/";
            },},{id: "projects-financial-ai",
          title: 'Financial AI',
          description: "Machine learning applications in quantitative finance",
          section: "Projects",handler: () => {
              window.location.href = "/projects/financial-ai/";
            },},{id: "projects-lean-relay",
          title: 'Lean Relay',
          description: "A command-line tool and agent skill for sending a Lean 4 goal to a specialist and checking the proof locally.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/lean-relay/";
            },},{id: "projects-l-infty-algebroids-and-lie-infty-groupoids",
          title: '$L_\infty$-Algebroids and Lie $\infty$-Groupoids',
          description: "Homotopy-theoretic structures in higher differential geometry",
          section: "Projects",handler: () => {
              window.location.href = "/projects/linfty-algebroids/";
            },},{id: "projects-llm-amp-natural-language-processing",
          title: 'LLM &amp;amp; Natural Language Processing',
          description: "Research on Large Language Models and NLP applications",
          section: "Projects",handler: () => {
              window.location.href = "/projects/llm-nlp/";
            },},{id: "projects-mathematical-physics",
          title: 'Mathematical Physics',
          description: "Geometric structures in gauge theory and quantization",
          section: "Projects",handler: () => {
              window.location.href = "/projects/mathematical-physics/";
            },},{id: "projects-quantum-loop",
          title: 'Quantum-Loop',
          description: "Spec-driven autonomous development loop for Claude Code",
          section: "Projects",handler: () => {
              window.location.href = "/projects/quantum-loop/";
            },},{id: "projects-quiver-math-research-agent",
          title: 'Quiver Math Research Agent',
          description: "AI-powered math research assistant with branching dialogue, RAG knowledge retrieval, and paper writing",
          section: "Projects",handler: () => {
              window.location.href = "/projects/quiver-math-research-agent/";
            },},{id: "projects-quiver",
          title: 'Quiver',
          description: "An infinite canvas for math research",
          section: "Projects",handler: () => {
              window.location.href = "/projects/quiver/";
            },},{id: "projects-singular-foliations",
          title: 'Singular Foliations',
          description: "Geometry and topology of singular foliations on smooth manifolds",
          section: "Projects",handler: () => {
              window.location.href = "/projects/singular-foliations/";
            },},{id: "projects-soliton",
          title: 'Soliton',
          description: "Risk-adaptive multi-agent PR review for Claude Code &amp; Cursor",
          section: "Projects",handler: () => {
              window.location.href = "/projects/soliton/";
            },},{id: "projects-transcend-ai",
          title: 'Transcend AI',
          description: "AI-driven platform for rare genetic disease identification in pediatric care",
          section: "Projects",handler: () => {
              window.location.href = "/projects/transcend-ai/";
            },},{id: "projects-waterbert-amp-waterkers",
          title: 'WaterBERT &amp;amp; WaterKERS',
          description: "Domain-adapted language models, structured water-treatment evidence, and hybrid literature retrieval",
          section: "Projects",handler: () => {
              window.location.href = "/projects/waterbert/";
            },},{id: "projects-waterrag",
          title: 'WaterRAG',
          description: "Agentic RAG framework for wastewater treatment to support net-zero carbon emissions",
          section: "Projects",handler: () => {
              window.location.href = "/projects/waterrag/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%6F%75@%65%78%61%6D%70%6C%65.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/1010907", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qc6CJjYAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://www.alberteinstein.com/", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
