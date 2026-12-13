const profile = {
  github: "https://github.com/sheshpalsingh01", linkedin: "https://www.linkedin.com/in/sheshpalsingh915/", email: "sheshpalsingh2024@gmail.com",
  resume: {enabled:false, path:"assets/resume/Sheshpal_Singh_Resume.pdf"}, location: "Greater Delhi Area",
  experience: [{title: "Blostem", details: "Noida, Uttar Pradesh, India"}],
  education: [{title: "Bundelkhand University, Jhansi", details: "2023–2027"}],
  certifications: [
    {title: "Generative AI Course With Langchain and Huggingface", details: "Udemy · April 2026"},
    {title: "Introduction of Machine Learning for Trading", details: "QuantInsti · December 2025"},
    {title: "Python for Trading : Basic", details: "QuantInsti · December 2025"},
    {title: "Python for Data Science and Machine Learning", details: "Udemy · June 2025"}
  ]
};
const projects = [
 {id:"financial-retrieval", name:"Financial Document Chatbot", category:"Retrieval systems", color:"mint", art:"retrieval", repo:"Financial-Document-Chatbot", file:"reg_pipeline.py", rev:"68b8e2947152e310c08f31e53c04f95d94651395", stack:["Python","LangChain","FAISS"], description:"Ask questions across financial documents using retrieval grounded in the uploaded text.", flow:["Load document","Split text","FAISS retrieval","Generate answer"],
 problem:"A question about a financial figure needs both the number and the passage that explains it. The application accepts PDF, CSV and text documents as its source material.",
 decisions:"Recursive splitting creates 1,000-character chunks with a 100-character overlap. Maximal marginal relevance selects up to five passages, balancing similarity with variety.",
 implementation:"The chain joins the retrieved passages and sends them with the question to an NVIDIA chat model. Its prompt asks for numerical detail and a fallback when evidence is missing.",
 testing:"A review can pair questions with known passages, check the retrieved context, then compare each answer against the source figures. A separate set of unanswerable questions can check the fallback.",
 security:"Embeddings and answer generation use a hosted provider. Document approval and API key management are deployment requirements.",
 reliability:"The loader rejects unsupported extensions. Chunk boundaries can separate a table header from the value it describes.",
 deployment:"The repository includes a Streamlit entry point. Running the chain requires an NVIDIA API key.",
 lesson:"For a question about a growth rate, a relevant paragraph is only part of the evidence. The answer also needs the correct period, units and comparison value."},
 {id:"research-agents", name:"Multi-Agent Research Assistant", category:"Agentic workflows", color:"violet", art:"agents", repo:"langchain_multi_agent_research",file:"src/pipelines/agents_pipeline.py",rev:"131d4998bf482c94ea07b2df3953d45c99cf3c39",stack:["LangChain","Python","Flask"], description:"Coordinate search, source reading, report writing and critique in a four-stage research workflow.",flow:["Search topic","Read source","Draft report","Review draft"],
 problem:"Turning a topic into a reviewable report requires a way to carry source material through discovery, writing and review.",
 decisions:"Four sequential stages share a state dictionary. Each stage produces an artifact that can be inspected independently.",
 implementation:"The reader selects one URL from the search results. The writer receives both the results and scraped text. The critic returns feedback alongside the report.",
 testing:"API tests cover empty, malformed and oversized topics, plus missing provider keys. Report accuracy would require a separate source-by-source review.",
 security:"The workflow handles external web content and uses provider credentials. Retrieved material needs review before a report is used.",
 reliability:"The reader has a recursion limit of six. A poor source choice can affect both the draft and its critique.",
 deployment:"The repository provides a Flask application and a command-line entry point. The web endpoint checks for OpenAI and Tavily credentials.",
 lesson:"Keeping source text, draft and feedback separate makes it possible to locate which stage introduced an unsupported claim."},
 {id:"voice-memory",name:"Voice Agent Memory",category:"Context engineering",color:"amber",art:"memory",repo:"lang_memory",file:"voice_agent_memory.py",rev:"d0ef0b88c7843d1e59d365111dac0f553ff6c270",stack:["Python","Episodic memory","PostgreSQL"],description:"Carry caller preferences and relevant history between conversations using three layers of memory.",flow:["Start call","Load caller context","Capture turns","Persist episode"],
 problem:"A returning caller can have durable preferences and a new request. The dialog manager needs access to both kinds of context.",
 decisions:"The orchestrator separates live call state, caller memory and campaign knowledge. Reflection periodically distils durable preferences from call history.",
 implementation:"Starting a session creates a fresh active buffer and loads caller memory. Closing a call writes its transcript through the knowledge layer and returns a summary and outcome.",
 testing:"Repository tests cover the active buffer, caller memory, window trimming and campaign isolation. Those contracts provide concrete starting points for a deployment evaluation.",
 security:"Caller profiles are shared across campaigns while episodes are campaign-scoped. Retention and erasure behavior need review for the intended deployment.",
 reliability:"Empty transcripts return a failed outcome. Periodic reflection trades an additional model call for refreshed preferences.",
 deployment:"The orchestrator supports local storage and a database-backed retention path. A voice integration is included in the repository.",
 lesson:"A fresh session buffer and a durable profile serve different purposes. Explicit lifetimes make it easier to reason about what a returning caller will bring into the next call."},
 {
   id: "wine-quality", name: "VinAI · Wine Quality Prediction", category: "Machine learning operations",
   color: "amber", art: "agents", repo: "Data-science-Production",
   rev: "ffc85c81b775b4fb2bc7229cd47237917b6f9092", file: "src/Datascience/components/model_evaluation.py",
   stack: ["scikit-learn", "MLflow", "Pandas"],
   description: "Estimate wine quality from laboratory measurements and track how far each model’s predictions miss the observed scores.",
   flow: ["Read training split", "Fit ElasticNet", "Predict test scores", "Log metrics"],
   problem: "To compare training runs, a reviewer needs the input parameters, the fitted model and a consistent measure of error on test data.",
   decisions: "The trainer takes the two ElasticNet regularization parameters from configuration. Training and evaluation read separate CSV inputs.",
   implementation: "The trainer saves the fitted estimator with joblib. The evaluator reloads it, separates the quality label from the test features and predicts a score for each row.",
   testing: "The evaluator computes MAE, RMSE and R². It saves the values as JSON and logs them alongside the run parameters in MLflow.",
   security: "The evaluator reads remote tracking credentials from the environment. Model artifacts loaded with joblib need a trusted source.",
   reliability: "A saved score is meaningful only for the feature schema and test split used in that run. Changing either affects comparisons.",
   deployment: "The evaluation code logs the model artifact to MLflow and selects a registration path according to the tracking backend.",
   lesson: "MAE gives a reviewer an error in wine-quality score units. Looking at RMSE alongside it gives larger misses more weight."
 },
 {
   id: "nasa-airflow", name: "NASA Astronomy Data Pipeline", category: "Workflow automation",
   color: "mint", art: "memory", repo: "Airflow-with-ETL-pipeline",
   rev: "c8c21ca64eda51b06121d2e7492a57ccc4dcd45a", file: "dags/etl.py",
   stack: ["Apache Airflow", "PostgreSQL", "SQL"],
   description: "Collect NASA’s Astronomy Picture of the Day metadata in a daily workflow that handles repeat inserts for the same date.",
   flow: ["Prepare table", "Fetch NASA metadata", "Select fields", "Insert by date"],
   problem: "A daily API ingest needs to survive task retries without counting a day’s astronomy entry twice.",
   decisions: "The Airflow DAG separates extraction, transformation and loading. The table uses the observation date as a unique key.",
   implementation: "An HTTP operator requests the APOD endpoint. A task picks the title, description, URL, date and media type before a parameterized PostgreSQL insert.",
   testing: "A repeatability check is to load one response twice and count rows for its date. A second fixture with a different date should add a row.",
   security: "The DAG addresses services through Airflow connections and binds response values as SQL parameters.",
   reliability: "The DAG allows two task retries. A conflicting date is skipped, so later corrections from NASA need a separate update policy.",
   deployment: "The repository includes a Dockerfile and Compose configuration. The DAG expects named NASA and PostgreSQL connections.",
   lesson: "Retries are easier to reason about when the database enforces the same identity rule as the source data."
 },
 {
   id: "movie-sentiment", name: "Movie Review Sentiment Classifier", category: "Deep learning application",
   color: "violet", art: "retrieval", repo: "MovieReviewEndToEnd",
   rev: "aadcda95ef5af911e2a4c8fd66234c0eb4c7449d", file: "app.py",
   stack: ["TensorFlow", "Keras", "Streamlit"],
   description: "Turn a written movie review into a positive or negative prediction using a saved recurrent neural network.",
   flow: ["Enter review", "Encode words", "Pad sequence", "Classify sentiment"],
   problem: "A trained model consumes integers, while the person using the app writes a free-form review. Inference needs a consistent translation between the two.",
   decisions: "The app lowercases and splits text, looks up each word in the IMDb index and pads or truncates the sequence to 500 positions.",
   implementation: "Keras loads the bundled HDF5 model. Streamlit presents a positive label for scores of 0.5 or higher and a negative label below that threshold.",
   testing: "Try paired reviews that differ by one negation, then repeat with unseen vocabulary. Compare both the score and the label to see where preprocessing matters.",
   security: "The prediction path runs the saved model on the application host. The model artifact and vocabulary are dependencies of that host.",
   reliability: "Unknown words map to zero. Whitespace splitting also leaves punctuation attached, so a familiar word with punctuation can miss the lookup.",
   deployment: "The Streamlit entry point expects the HDF5 file in its working directory and the Keras IMDb word index to be available.",
   lesson: "A useful inference check compares the exact integer sequences seen during training and serving before interpreting a surprising prediction."
 }
];
const skills = [
 ["Programming & backend","Python · Flask","research-agents"],["AI engineering","LangChain · RAG · embeddings","financial-retrieval"],["Retrieval & storage","FAISS · PostgreSQL","voice-memory"],["Automation","Apache Airflow · SQL · scheduled ETL","nasa-airflow"],
 ["Machine learning & MLOps","scikit-learn · Pandas · MLflow","wine-quality"],
 ["Deep learning","TensorFlow · Keras · Streamlit","movie-sentiment"]
];
const notes = [
  ["Choosing passages for a financial question", "financial-retrieval",
    "Check whether a retrieved figure still has its units, reporting period and comparison value."],
  ["Where to inspect a research workflow", "research-agents",
    "Trace a claim from the finished report back to the page the reader selected."],
  ["How long should caller context live?", "voice-memory",
    "Follow a returning caller to see which details belong to one call and which carry into the next."]
];

const walkthrough = {
  project: "financial-retrieval",
  stages: [
    { name: "Chunk", diagram: "chunk", heading: "Keep nearby text together", detail: "Split each document into 1,000-character passages with 100 characters of overlap at each boundary." },
    { name: "Retrieve", diagram: "search", heading: "Select passages for the question", detail: "Search the FAISS index with maximal marginal relevance to return up to five relevant, varied passages." },
    { name: "Answer", diagram: "answer", heading: "Give the model a source to work from", detail: "Send the question and selected passages to the model with instructions to preserve figures and flag missing information." }
  ]
};

const notePrompts = {
  "financial-retrieval": [
    "Pick one percentage from a financial report. Record its period, units and comparison value alongside the original passage.",
    "Ask for that figure, then check whether the selected passages contain every qualifier. If a table heading is missing, inspect the chunk boundary before changing the prompt.",
    "Repeat with a period absent from the report and check whether the answer acknowledges the missing evidence."
  ],
  "research-agents": [
    "Choose one factual claim in the generated report and find its supporting sentence in the scraped source.",
    "If the source lacks the detail, inspect the search results and reader selection. If the detail is present, compare the source wording with the writer’s claim.",
    "Read the critic’s feedback last and record whether it identified the same discrepancy."
  ],
  "voice-memory": [
    "Create a test caller with one durable preference and one request that belongs only to the current call.",
    "End the first call, open a second session, and inspect the opening context. Check the recovered preferences and the fresh active buffer separately.",
    "Repeat under a different campaign and check which profile fields and past episodes the new session can access."
  ]
};
