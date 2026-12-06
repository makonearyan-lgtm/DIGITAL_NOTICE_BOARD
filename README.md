# Digital Notice Board — MGM's College of Engineering, Nanded

A centralized full-stack web application built for **MGM's College of Engineering, Nanded** to modernize campus communication. It replaces traditional physical bulletin boards with an organized, searchable, and real-time digital portal for students, faculty, and administrative staff.

---

## Problem Statement & Purpose

In academic institutions, important updates—such as examination schedules, departmental circulars, scholarship deadlines, placement drives, and college event announcements—are often scattered across physical notice boards and informal messaging groups. Critical notices are frequently missed or buried.

The **Digital Notice Board** provides a single verified platform where authorized administrators and faculty can publish official notices, and students can immediately view, filter, and download circulars from any device.

---

## Key Features

* **Real-Time Centralized Feed:** Displays all active college and departmental notices in reverse-chronological order with timestamps and publisher details.
* **Department & Category Filtering:** Filter announcements by branch (**CSE, IT, Mechanical, Civil, E&TC, First Year**) and category (**Academics, Exams, Events, Placements, Scholarships, Urgent**).
* **Role-Based Access Control (RBAC):**
  * **Students / Visitors:** View, search, filter, and download attached circulars without requiring complex setup.
  * **Admins / Faculty:** Authenticated dashboard to create, edit, pin urgent notices, set auto-expiry dates, and remove outdated posts.
* **Attachment & Circular Support:** Upload and preview signed PDF circulars, exam timetables, and event posters directly alongside notice text.
* **Pinned & Priority Notices:** Highlight urgent deadlines and exam updates at the top of the board.
* **Responsive Design:** Built to work seamlessly across mobile phones, laptops, and campus corridor display screens.

---

## Project Structure

```text
Digital-Notice-Board/
├── frontend/          # Client-side interface, notice feed, filters, and admin panel
├── backend/           # REST API server, authentication middleware, and database logic
├── .gitignore         # Excludes node_modules, virtual environments, and .env secrets
└── README.md          # Project documentation and setup guide
