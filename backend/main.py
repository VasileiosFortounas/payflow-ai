from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()
client = Groq(api_key=os.getenv("GROQ_API_KEY"))

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# BACK TO ORIGINAL: The data is fixed inside the code again
employees_db = [
    {"name": "Alice Smith", "hourly_rate": 50.0, "hours_worked": 40, "dept": "Engineering"},
    {"name": "Bob Jones", "hourly_rate": 35.0, "hours_worked": 45, "dept": "Marketing"}
]

@app.get("/calculate-payroll")
def calculate_payroll():
    results = []
    for emp in employees_db:
        gross = emp["hourly_rate"] * emp["hours_worked"]
        results.append({
            "name": emp["name"],
            "gross": gross,
            "net": gross * 0.8, # 20% tax calculation
            "dept": emp["dept"]
        })
    return results

@app.get("/ai-summary")
def get_ai_summary():
    data_context = f"Current Payroll: {employees_db}"
    completion = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {"role": "system", "content": "Analyze this payroll and give a 1-sentence business insight."},
            {"role": "user", "content": data_context}
        ]
    )
    return {"insight": completion.choices[0].message.content}

if __name__ == "__main__":
    import uvicorn
    # Running on 8080 to avoid the 'Access Denied' error
    uvicorn.run(app, host="127.0.0.1", port=8080)