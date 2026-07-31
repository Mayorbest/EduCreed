# EduCreed 🛡️🎓
**Rebuilding Education Through Connection, Character, and Care.**

EduCreed is a holistic, full-stack educational technology platform designed to bridge the gap between academic performance and behavioral development. By uniting students, parents, and certified therapists into a single cohesive ecosystem, EduCreed provides real-time behavioral tracking, proactive AI intervention, and global peer-to-peer collaboration in a strictly safeguarded environment.

---

## 🌟 Project Overview

Modern educational tools often isolate students. EduCreed rectifies this by operating on a three-pillar architecture:
1. **The Admin (Therapist) Portal:** For managing assigned families, reviewing AI-flagged behavioral alerts, and conducting remote therapy sessions.
2. **The Parent Portal:** For monitoring real-time behavioral graphs and engaging in AI-guided parental education courses[cite: 1].
3. **The Student Portal:** For academic assistance, psychological skill-building, discovering tailored opportunities, and collaborating with global peers[cite: 1].

---

## 🚀 Core Features

### 👨‍🎓 Student Hub
* **Academy Help Center:** An integrated AI study assistant that acts as a secure notebook, answering questions based strictly on uploaded course files[cite: 1]. 
* **Smart Timetable Generator:** AI-generated study schedules outputted in Excel format and synced with Google Calendar for notifications[cite: 1].
* **Global Peer Synergy:** A collaborative network allowing students to match globally based on academic level, department, and hobbies[cite: 1]. Includes AI-proctored text chat and image sharing.
* **Opportunity Engine:** A curated feed of hackathons, internships, and scholarships tailored to the student's specific profile and long-term goals[cite: 1].
* **Psychological Courses:** Interactive modules (e.g., self-esteem, sex education) summarized by AI with real-world application examples[cite: 1].

### 👨‍👩‍👦 Parent Portal
* **Real-Time Behavioral Analytics:** Visual graphs displaying the week-by-week behavioral trajectory of their wards[cite: 1].
* **Parental Education Hub:** Structured video courses teaching behavioral modification and home management[cite: 1]. The AI tracks engagement (e.g., video watch time) and provides practical scenarios upon completion[cite: 1].
* **AI Remediation Alerts:** If a child's behavior dips, the AI pinpoints specific course chapters for the parent to review and suggests seeking validation from their assigned therapist[cite: 1].

### 🧑‍⚕️ Therapist/Admin Portal
* **Family Management Dashboard:** Allows counselors to monitor the activities of assigned families and send recommendations or meeting invitations[cite: 1].
* **AI Summary Recommendations:** Generates immediate contextual insights concerning family dynamics and flags pressing issues requiring intervention[cite: 1].
* **Counselor Community:** An interaction ground for admins to discuss pressing issues and share professional recommendations[cite: 1].

### 🛡️ AI Sentinel (System-Wide Proctoring)
* **Real-Time Moderation:** All global peer video, audio, and text interactions are actively monitored by an AI Sentinel using Speech-to-Text NLP and computer vision frame-sampling.
* **Automated Kill-Switch:** Instantly terminates sessions involving indiscipline or community violations, redirecting the offending student to mandatory restorative learning modules while alerting the parent and counselor.

---

## 🏗️ System Architecture & Tech Stack

This repository is structured as a full-stack monorepo containing both the frontend client applications and the backend API services.

### Frontend (Client-Side)
* **Framework:** React Native / Expo (Mobile - Parents & Students) & Next.js/React (Web - Therapist Dashboard).
* **State Management:** Redux Toolkit / Zustand.
* **Real-Time Comms:** Socket.io-client, Agora/LiveKit SDK (for remote live meetings)[cite: 1].

### Backend (Server-Side)
* **Framework:** Node.js (Express) or Python (FastAPI) to handle complex AI routing.
* **AI Integrations:** LangChain, OpenAI / Google Gemini APIs (for course summarization and daily companion features)[cite: 1].
* **Real-Time Engine:** WebSockets for instant behavioral data transmission to parent/admin dashboards.

### Databases
* **Relational Data (PostgreSQL):** Handles strict schemas for user profiles, KYC verification data, and role assignments[cite: 1].
* **Unstructured Data (MongoDB):** Stores chat logs, AI interactions, and real-time behavioral telemetry.

---

## 📂 Repository Structure

```text
educreed/
├── docs/                  # Architecture specs, ER diagrams, and Figma links
├── frontend-mobile/       # React Native app for Students and Parents
├── frontend-web/          # Next.js web portal for Admins/Therapists
├── backend/               # Core API server, Database models, and AI routing
├── ai-sentinel/           # Microservice for real-time video/audio proctoring
├── .gitignore
└── README.md