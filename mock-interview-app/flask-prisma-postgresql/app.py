import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from psycopg2 import connect
from psycopg2.extras import Json
from dotenv import load_dotenv
from data.data import interviewers

load_dotenv()

app = Flask(__name__)
CORS(app)

DATABASE_URL = os.getenv("DATABASE_URL")

def get_db_connection():
    return connect(DATABASE_URL)

def create_table():
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('''
      CREATE TABLE IF NOT EXISTS interviewers (
         id INT PRIMARY KEY,
         name VARCHAR(100),
         title VARCHAR(100),
         company VARCHAR(100),
         experience INT,
         rate INT,
         image TEXT,
         skills TEXT[],
         availability TEXT[]
      );
   ''')
    conn.commit()
    cur.close()
    conn.close()

def seed_data():
    conn = get_db_connection()
    cur = conn.cursor()

    for interviewer in interviewers:
        print(f"Inserting: {interviewer['name']}") # Debugging log
        cur.execute('''
         INSERT INTO interviewers
         (id, name, title, company, experience, rate, image, skills, availability)
         VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
         ON CONFLICT (id) DO NOTHING;
      ''', (
         interviewer['id'],
         interviewer['name'],
         interviewer['title'],
         interviewer['company'],
         interviewer['experience'],
         interviewer['rate'],
         interviewer['image'],
         interviewer['skills'],
         interviewer['availability'],
      ))

    conn.commit()
    cur.close()
    conn.close()

@app.route('/api/interviewers', methods=['GET'])
def get_interviewers():
    skills = request.args.get('skills', '')
    experience = request.args.get('experience', '')

    conn = get_db_connection()
    cur = conn.cursor()

    query = "SELECT * FROM interviewers WHERE TRUE"
    params = []

    if skills:
        skills_list = [skill.strip() for skill in skills.split(',')]
        query += f" AND skills && ARRAY[{','.join(['%s'] * len(skills_list))}]::TEXT[]"
        params.extend(skills_list)
    if experience:
        query += " AND experience >= %s"
        params.append(int(experience))

    cur.execute(query, params)
    rows = cur.fetchall()
    cur.close()
    conn.close()

    result = [{
      "id": row[0],
      "name": row[1],
      "title": row[2],
      "company": row[3],
      "experience": row[4],
      "rate": row[5],
      "image": row[6],
      "skills": row[7],
      "availability": row[8]
   } for row in rows]

    return jsonify(result)

if __name__ == '__main__':
    create_table()
    #seed_data()
    app.run(debug=True)
