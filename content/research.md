---
# Research page.
#
# Live entries are fetched from the Research Google Sheet
# (see utils/fetchResearchSheet.js). The `papers:` list below serves as the
# build-time fallback if the sheet is empty or unreachable.
#
# Google Sheet columns:
#   Name | People List | Conference/Workshop | Month/Year | Paper Link | Website/Code Link
#
# Required: name, people (list), venue, date.
# Optional: paperLink (to PDF or DOI), codeLink (to project website or code repo).

eyebrow: Activities
title: Research
desc: Research papers authored by SRA members at international conferences and workshops.
papers:
  - name: 'Acti-V-Link: An Active Surface, Visual Feedback Based, Mechanically Underactuated Gripper for In-Hand Manipulation'
    people:
      - Karthik Swaminathan
      - Mohammed Saad Hashmi
      - Alqama Shaikh
      - Vikas Phalle
    venue: 'In-hand manipulation, Active surfaces, Under-actuated mechanisms. RobCE 2024'
    date: 21 August 2024
    paperLink: 'https://dl.acm.org/doi/abs/10.1145/3674746.3674796#'
  - name: 'DEEPFAKE CLI: Accelerated Deepfake Detection using FPGAs'
    people:
      - Omkar Bhilare
      - Rahul Singh
      - Vedant Paranjape
      - Sravan Chittupalli
      - Dr. Shraddha Suratkar
      - Prof. Faruk Kazi
    venue: 'Parallel and Distributed Computing, Applications and Technologies. PDCAT 2022'
    date: 08 April 2023
    paperLink: 'https://doi.org/10.1007/978-3-031-29927-8_4'
  - name: Swarm Robots in a Closed Loop Visual Odometry System by Using Visible Light Communication
    people:
      - Dhiraj Patil
      - Kewal Shah
      - Udit Patadia
      - Nilay Sheth
      - Rahul Solank
      - Anshuman Singh
    venue: Advances in Signal Processing and Intelligent Recognition Systems. SIRS 2017
    date: 27 September 2017
    paperLink: 'https://doi.org/10.1007/978-3-319-67934-1_18'
---
