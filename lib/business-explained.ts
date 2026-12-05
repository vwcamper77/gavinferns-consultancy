import { blogOrigin, type BlogArticle } from "./blog";

type Brief = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  action: string;
  actionDetail: string;
  offer: { title: string; summary: string; button: string; exit: string; steps: { title: string; detail: string }[] };
  html: string;
};

export const businessExplained: Brief[] = [
  {
    slug: "grow-profitably",
    title: "Revenue is vanity. Profit is reality.",
    excerpt: "Use a simple margin and cash check to find out whether more sales are making your business stronger.",
    category: "Profitability",
    action: "Start your profitability review",
    actionDetail: "Bring two comparable trading periods and the type of work you want to grow. Tell me where the extra turnover came from and what happened to margin and cash.",
    offer: {
      title: "The profitable growth worksheet",
      summary: "Compare two periods, spot a margin squeeze and pick one customer group or service to investigate.",
      button: "Open the profit worksheet",
      exit: "Before you go, take the worksheet and compare your last two trading periods.",
      steps: [
        { title: "Pick two comparable periods", detail: "Write down the dates, any seasonal differences and sales excluding VAT. Use the same cost definitions in both periods." },
        { title: "Calculate gross profit and gross margin", detail: "Gross profit = sales − direct costs. Gross margin = gross profit ÷ sales × 100. If there are no sales, leave the percentage blank." },
        { title: "Check whether extra profit covered overhead", detail: "Change in gross profit − change in overhead = change in operating profit in this simplified comparison. Reconcile against your accounts before deciding." },
        { title: "Check cash separately", detail: "Note overdue invoices, stock, deposits and extra supplier payments. Record which has tied up the most cash and who can act this week." },
        { title: "Make one commercial decision", detail: "Choose one job type, service or customer group. List the next price, delivery or collection change to test and set a review date." },
      ],
    },
    html: `
      <p>A business can take on £150,000 of extra work and end the year with less gross profit. The sales report looks better. The team is busier. There is less money left to cover rent, management and the next hire.</p>
      <h2>Compare the money left after delivery</h2>
      <p>Imagine a contractor comparing two trading periods. The example uses comparable periods and the same definition of direct costs.</p>
      <table><caption>Illustrative trading periods</caption><thead><tr><th scope="col">Measure</th><th scope="col">Period A</th><th scope="col">Period B</th></tr></thead><tbody>
      <tr><th scope="row">Turnover</th><td>£650,000</td><td>£800,000</td></tr><tr><th scope="row">Direct costs</th><td>£455,000</td><td>£608,000</td></tr>
      <tr><th scope="row">Gross profit</th><td>£195,000</td><td>£192,000</td></tr><tr><th scope="row">Gross margin</th><td>30%</td><td>24%</td></tr></tbody></table>
      <p>The six-percentage-point drop in margin takes £3,000 out of gross profit. If overhead also rises by £20,000, operating profit falls by £23,000 in this simplified example. At £800,000 of turnover, a 24.375% margin would recover the old gross profit. It would take 26.875% to recover it and cover that £20,000 of extra overhead.</p>
      <h2>Find out which work changed the result</h2>
      <p>Split the two periods by customer group, job type or service. Start with the category that changed most. Did discounts reduce the price? Did labour overruns, subcontracting or repeat visits raise the cost? Did you sell more of a lower-margin service?</p>
      <p>Use the <a href="/three-multipliers-of-growth">Three Multipliers of Growth</a> to identify what drove sales: customer numbers, purchase frequency or average order value. Check the costs and capacity needed to deliver each change. A higher order value is worth pursuing only if the work it brings leaves enough behind.</p>
      <h2>Look at cash before taking on another job</h2>
      <p>Check overdue invoices, stock and supplier payments. An invoice can contribute to profit and still leave you funding labour or materials until the customer pays. Before hiring or chasing another account, write down which jobs to reprice, which to deliver differently and which to collect sooner.</p>
      <p>Further reading from the UK government. <a href="https://www.gov.uk/growing-your-business/plan-for-growth">Plan for growth</a>.</p>`,
  },
  {
    slug: "ai-consultant-or-chatgpt",
    title: "Why hire an AI consultant when you have ChatGPT?",
    excerpt: "A practical way to decide when to handle a workflow yourself, use software you own or bring in fractional help.",
    category: "Fractional AI consulting",
    action: "Start your AI workflow review",
    actionDetail: "Bring one workflow, the tools it crosses and the point where it currently fails. We can work out whether it needs a configuration change, a short pilot or implementation support.",
    offer: {
      title: "The AI build-or-buy checklist",
      summary: "Make a defensible decision about one workflow before spending money on licences, a build or outside help.",
      button: "Open the AI decision checklist",
      exit: "Still deciding whether you need help? Take the checklist and score one workflow with your team.",
      steps: [
        { title: "Define the job", detail: "Name the person who does the task, the input, the expected output and what a costly failure looks like." },
        { title: "Trial what you already own", detail: "List tools and native automations. Test an ordinary input, an exception and missing data in each viable option." },
        { title: "Check permissions and ownership", detail: "Name the approved sources, who can read them, who signs off outcomes and who fixes the workflow if it stops." },
        { title: "Compare the total cost", detail: "Estimate staff time, licences, integration, training and maintenance. Decide what result would justify those costs." },
        { title: "Choose a route", detail: "Record self-serve, configure existing software or run a bounded pilot with outside support. Name the owner and review date." },
      ],
    },
    html: `
      <p>If someone wants help turning meeting notes into an agenda, an approved assistant and a quick human edit may be all they need. A weekly report assembled from three systems is a different job. Someone has to agree which figures count, what can be shared and who acts when the numbers are wrong.</p>
      <h2>Use the simplest option that passes the test</h2>
      <ul>
      <li><strong>Do it yourself</strong> when one person controls the input, can check the answer and can recover easily from a mistake.</li>
      <li><strong>Configure software you own</strong> when the systems already support the workflow. A saved report, reminder or native connector may cover it.</li>
      <li><strong>Bring in implementation help</strong> when multiple teams need a reliable handoff, systems disagree or nobody has time to test and own the process.</li>
      </ul>
      <p>ChatGPT can work with connected tools where the app, workspace and permissions support it. Check what your organisation has approved and what each connection can see before making it part of a process. <a href="https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt">OpenAI’s guide to apps in ChatGPT</a>.</p>
      <h2>Put a recurring job through all three options</h2>
      <p>Take a weekly list of late customer orders. If the order system has a reliable promised date and a dispatch date, first try its own exception report. If the reasons sit in a different tool, test whether a standard integration gets them into the report. If colleagues see different records, agree who is allowed to see each entry before adding a summary.</p>
      <p>Run an ordinary order, an order with two conflicting dates and an order with no update. Compare how often the output is correct, how long someone spends checking it and who gets the call when a feed fails. Include ongoing support alongside the upfront quote.</p>
      <h2>What a useful consulting brief buys</h2>
      <p>A useful brief names the workflow, its owner, the return you need and the handover. Ask for a small test with a decision date. If existing software works on the exceptions and your team can run it reliably, that is a good outcome. If the gap is real, commission work against that gap.</p>
      <p>Further reading. <a href="https://www.gov.uk/government/publications/ai-cyber-security-code-of-practice/code-of-practice-for-the-cyber-security-of-ai">UK AI Cyber Security Code of Practice</a>.</p>`,
  },
  {
    slug: "morning-business-briefing",
    title: "Your entire business. One morning email.",
    excerpt: "See how to design a daily management briefing that shows each team the exceptions it can act on.",
    category: "Management reporting",
    action: "Design your morning briefing",
    actionDetail: "Start a discovery brief with the first decision you make each morning, the source you check and who needs to act when something changes.",
    offer: {
      title: "The morning briefing template",
      summary: "Draft tomorrow’s email with one action per exception, a named owner and a rule for missing figures.",
      button: "Open the briefing template",
      exit: "Take the briefing template and write tomorrow’s three most useful lines.",
      steps: [
        { title: "Set the header", detail: "Date and time · reporting period · source update times · named briefing owner." },
        { title: "Write the exception lines", detail: "Decision or exception · verified figure and threshold · source record · responsible person · action and deadline." },
        { title: "Route each view", detail: "Director sees decisions. Finance sees outstanding invoices. Operations sees jobs at risk. Confirm who can receive or open each source." },
        { title: "Write the missing-data line", detail: "If a source is stale or unavailable, mark its section unavailable, show the last confirmed update and tell the owner who can check it." },
        { title: "Run a manual trial", detail: "Send the draft internally with approval. Record which lines led to action, what was missed and what nobody needed." },
      ],
    },
    html: `
      <p>Imagine opening your inbox at 7 am and knowing which job needs a decision, which invoice needs chasing and which quote is about to go cold. That takes an agreed set of decisions and reliable source data. The email is the last step.</p>
      <h2>Show a decision, a name and a deadline</h2>
      <p>Here is an illustrative briefing for an engineering business. The figures are examples.</p>
      <table><caption>Same reporting cycle, different responsibilities</caption><thead><tr><th scope="col">Reader</th><th scope="col">Exception</th><th scope="col">Next action</th></tr></thead><tbody>
      <tr><th scope="row">Director</th><td>Two live jobs forecast over labour budget.</td><td>Decide on revised cover at the 9 am review.</td></tr>
      <tr><th scope="row">Finance</th><td>Four invoices totalling £18,400 are more than 30 days overdue.</td><td>Confirm which are disputed before contacting customers.</td></tr>
      <tr><th scope="row">Sales</th><td>Three quotes over £10,000 have no follow-up logged for seven days.</td><td>Assign next actions to the account owners today.</td></tr></tbody></table>
      <p>Include a source record and last update time on each line. Limit who receives commercially sensitive figures, and make sure links still respect the permissions on the underlying systems.</p>
      <h2>Make missing data visible</h2>
      <p>If the finance export missed its morning run, show “Overdue invoices unavailable. Last confirmed update yesterday at 17:00.” Direct the report owner to check the source. A zero means you checked and found nothing. A blank means you may have no idea.</p>
      <h2>Try five mornings before automating</h2>
      <p>Build the first email from existing reports. Send it to a small internal group whose access is already approved. At the end of the week, cross out lines nobody acted on, record decisions it helped and note how much time it took to assemble. Keep calculations and thresholds in the source or agreed business rules. Use a generated summary only where it saves time and can be checked against records.</p>`,
  },
  {
    slug: "from-strategy-to-working-ai",
    title: "From business strategy to building the solution",
    excerpt: "What a documented engineering prototype teaches about scoping, testing and deciding whether to scale an internal AI tool.",
    category: "AI implementation",
    action: "Scope your AI pilot",
    actionDetail: "Start with one recurring decision, the information people need to make it and an example of where the current process gets stuck.",
    offer: {
      title: "The one-page AI pilot brief",
      summary: "Write the problem, control boundaries and evidence needed for a clear scale, change or stop decision.",
      button: "Open the AI pilot brief",
      exit: "Got a possible AI project? Take the one-page brief to your next team discussion.",
      steps: [
        { title: "Describe the current job", detail: "Name the owner, users, recurring decision, existing workaround and what failure costs in time or rework." },
        { title: "Define scope and exclusions", detail: "Pick one class of questions or one output. Record permitted inputs and actions, and what stays with people." },
        { title: "Test against the current method", detail: "Use approved examples with known answers, an ambiguous case and a case the tool should refer to a person." },
        { title: "Agree acceptance criteria", detail: "Set a minimum for correct, source-backed answers, limits on review time and an explicit stop rule for access or evidence failures." },
        { title: "Plan handover", detail: "Name who maintains sources and access, who checks outputs and when you’ll decide to scale, change or stop." },
      ],
    },
    html: `
      <p>An engineering consultancy needed a more practical way to query a long contract and supporting policies while keeping tight control of sensitive project material. The challenge was to help people find obligations and check relevant passages before deciding what to do.</p>
      <p>I helped scope the questions and develop a local prototype with a browser interface, document ingestion and retrieval of relevant source material. It was intended to support human review. The published case study describes the prototype and its development stage. <a href="/case-studies/sensitive-project-ai">Read the engineering case study</a>.</p>
      <h2>Write the decision down first</h2>
      <p>Pick one job a real user needs to do. For a document tool, that might be finding the clause a project manager should read before instructing a subcontractor. Record where they look today, how long it takes and which sources settle the question. Compare the prototype against that method.</p>
      <h2>Test the awkward cases</h2>
      <p>Try a question with a known answer, a question where two documents appear to disagree and a question with no supporting passage. Check whether each cited passage actually supports the answer. A plausible answer with an irrelevant citation can create more work than a clear referral to the contract owner.</p>
      <p>Agree which documents can be used, who can see them, how updates are managed and who can approve an interpretation. Local deployment is one design choice. Access, source quality and monitoring still need separate tests.</p>
      <h2>Decide what earns a wider rollout</h2>
      <p>Set the acceptance criteria in advance. Compare time to find the relevant passage, review effort and the quality of the answer. Set a stop rule for serious failures such as exposing a restricted record or repeatedly presenting unsupported conclusions. At the review, choose to widen the pilot, narrow the question or stop.</p>
      <p>Further reading. <a href="https://www.gov.uk/government/publications/ai-cyber-security-code-of-practice">UK AI Cyber Security Code of Practice</a>.</p>`,
  },
];

export const blogListOffer = {
  slug: "blog",
  title: "The profitable growth worksheet",
  summary: "Take the worksheet from our Business Explained series and, if you choose, receive occasional tools and articles by email.",
  button: "Open the profit worksheet",
  exit: "Take a practical tool for your next planning session.",
  resource: "grow-profitably",
};

export function getBrief(slug: string) {
  return businessExplained.find(brief => brief.slug === slug);
}

export function websiteArticles(): BlogArticle[] {
  return businessExplained.map(brief => ({
    slug: brief.slug,
    title: brief.title,
    seoTitle: brief.title,
    description: brief.excerpt,
    excerpt: brief.excerpt,
    date: "2026-12-05",
    updated: "2026-12-05",
    canonical: `${blogOrigin}/blog/${brief.slug}`,
    html: brief.html,
    tags: [brief.category, "Business Explained"],
    categories: [brief.category],
    images: [],
    smrReleaseFingerprint: "",
  }));
}
