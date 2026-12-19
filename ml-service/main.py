from fastapi import FastAPI

app = FastAPI(
    title="Civic Grievance ML Service",
    description="AI-powered civic grievance classification and analysis",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "Civic Grievance ML Service is running!"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }