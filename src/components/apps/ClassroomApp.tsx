"use client";

import {
  GraduationCapIcon,
  UsersIcon,
  BookOpenIcon,
  BuildingIcon,
} from "@/components/icons/UIIcons";
import { iconForCourse } from "@/components/icons/ProjectThemeIcons";

const courses = [
  {
    id: 1,
    title: "Machine Learning & Deep Learning",
    institution: "Dakar Institute of Technology (DIT)",
    students: "80+",
    topics: [
      "Supervised/Unsupervised Learning",
      "Neural Networks",
      "NLP",
      "Computer Vision",
    ],
  },
  {
    id: 2,
    title: "Data Engineering",
    institution: "DIT — Master 2",
    students: "40+",
    topics: ["Spark", "Airflow", "Kafka", "Data Modeling", "ETL Pipelines"],
  },
  {
    id: 3,
    title: "Introduction à l'IA",
    institution: "AfriAI Solutions — Workshops",
    students: "200+",
    topics: ["Prompt Engineering", "LLMs", "RAG", "AI for Business"],
  },
  {
    id: 4,
    title: "Power BI & Business Intelligence",
    institution: "DIT & Formations pro",
    students: "60+",
    topics: ["DAX", "Data Modeling", "Dashboards", "KPI Design"],
  },
  {
    id: 5,
    title: "Full Stack Web Development",
    institution: "AfriAI Solutions",
    students: "100+",
    topics: ["React/Next.js", "FastAPI", "PostgreSQL", "Docker"],
  },
];

export default function ClassroomApp() {
  return (
    <div className="classroom-container">
      <div className="classroom-header">
        <GraduationCapIcon size={24} />
        <h2>Enseignement & Formation</h2>
      </div>

      <div className="classroom-stats">
        <div className="classroom-stat">
          <UsersIcon size={18} />
          <span className="classroom-stat-value">500+</span>
          <span className="classroom-stat-label">Étudiants formés</span>
        </div>
        <div className="classroom-stat">
          <BookOpenIcon size={18} />
          <span className="classroom-stat-value">5</span>
          <span className="classroom-stat-label">Cours actifs</span>
        </div>
        <div className="classroom-stat">
          <BuildingIcon size={18} />
          <span className="classroom-stat-value">3</span>
          <span className="classroom-stat-label">Institutions</span>
        </div>
      </div>

      <div className="classroom-courses">
        {courses.map((course) => (
          <div key={course.id} className="classroom-course">
            <div className="classroom-course-header">
              <span className="classroom-course-icon">
                {iconForCourse(course.id, 28)}
              </span>
              <div>
                <h3>{course.title}</h3>
                <p className="classroom-course-institution">
                  {course.institution}
                </p>
              </div>
              <span className="classroom-course-students">
                {course.students} étudiants
              </span>
            </div>
            <div className="classroom-course-topics">
              {course.topics.map((topic) => (
                <span key={topic} className="classroom-topic-tag">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
