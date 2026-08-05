# HIGH LEVEL DESIGN

The Eduwala platform is composed of three primary layers to ensure a scalable and maintainable system:

1. **Frontend Layer (Next.js)**: 
   - Handles all user interfaces including the Student Dashboard, Counselor Dashboard, Admin Panel, and the Public Website.
   - Built with Next.js 15, TypeScript, Tailwind CSS, and Shadcn UI.
   - Communicates with the Backend API for data and the AI Agent Service for intelligent chat/voice features.

2. **Backend API Layer (NestJS)**:
   - Manages core business logic, user authentication, CRM, lead management, and payments.
   - Built with NestJS, TypeScript, and Prisma ORM.
   - Uses PostgreSQL as the primary relational database for persistent storage of user profiles, colleges, and application data.

3. **AI Agent Service Layer (Python Microservice)**:
   - Handles all intelligent operations (intent detection, RAG-based knowledge retrieval, and AI interactions).
   - Built with Python, FastAPI, and LangGraph for agent orchestration.
   - Connects to LLMs (OpenAI, Gemini, Claude) and utilizes a multi-tiered memory system (Redis for short-term, PostgreSQL for long-term, and vector databases like Qdrant/pgvector for knowledge retrieval).

### High Level Architecture Diagram
```mermaid
graph TD
    User([Student / Counselor])
    User -->|Web Chat / Voice| Frontend[Next.js Frontend]
    Frontend -->|API Calls| Backend[NestJS Backend API]
    Frontend -->|AI Requests| AIAgent[AI Agent Service - FastAPI]
    
    Backend -->|Read/Write| DB[(PostgreSQL Database)]
    
    AIAgent -->|Long-term Profile| DB
    AIAgent -->|Prompts/Queries| LLM[LLM Engine - GPT/Gemini/Claude]
    AIAgent -->|RAG Queries| VectorDB[(Vector DB - Qdrant/pgvector)]
    AIAgent -->|Short-term Memory| Redis[(Redis)]
```

# LOW LEVEL DESIGN

### 1. Frontend Architecture
- **Framework**: Next.js (App Router)
- **State Management**: React Query / Context API
- **Styling**: Tailwind CSS & Framer Motion
- **Components**: 
  - `Public Pages`: Landing Page, College Discovery, Scholarship Discovery.
  - `Student Dashboard`: AI Profile, Recommendations, Application Tracking.
  - `Counselor/Admin Dashboard`: Lead Management (CRM), Analytics, Knowledge Base Management.

### 2. Backend Architecture
- **Framework**: NestJS
- **Database**: PostgreSQL (managed via Prisma)
- **Modules**:
  - `AuthModule`: JWT-based authentication, NextAuth integration.
  - `UsersModule`: Student, Counselor, and Admin management.
  - `LeadsModule`: CRM functionalities for counselors.
  - `CollegesModule`: CRUD operations for college data.

### 3. AI Agent Service Architecture
- **Framework**: FastAPI (Python)
- **Agent Orchestration**: LangGraph
- **Memory Subsystems**:
  - *Short-Term*: Redis (Tracks current conversation context with 24-hour TTL).
  - *Long-Term*: PostgreSQL (Stores structured student profile, budget, interests).
  - *Knowledge (RAG)*: Vector database (Stores college details, fees, placements).
  - *Graph Memory (Future)*: Neo4j (To map relationships between students, interests, and colleges).
- **Processing Flow**:
  1. Intent Detection
  2. Profile Extraction
  3. Memory Update
  4. Knowledge Retrieval (RAG)
  5. Response Generation

### 4. Infrastructure & Deployment
- **Containerization**: Docker
- **Process Manager**: PM2 (via `ecosystem.config.js`)
- **Web Server/Proxy**: Nginx
- **Hosting**: VPS/Cloud
- **Background Tasks**: Redis Queue & Celery Workers for processing.
