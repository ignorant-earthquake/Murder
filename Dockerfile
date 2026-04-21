FROM python:3.12-slim
 
#setting the working directory
WORKDIR /app
 
#installing all dependencies first (layer cache optimization)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
 
#copying project project files
COPY . .
 
#exposing port
EXPOSE 5000
 
#run with gunicorn in production, fallback to flask dev
CMD ["gunicorn", "--bind", "0.0.0.0:5000", "--workers", "2", "--timeout", "60", "app:app"]