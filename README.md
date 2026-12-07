# Project Documentation

## Overview

This project is built with Next.js and is structured in a modular way to make content management simple and maintainable.

The project is mainly divided into two important parts:

- **Components** → Reusable UI elements used across the website
- **Data Folder** → Contains all editable content such as projects, skills, navbar links, footer information, etc.

This structure allows you to easily update website content without modifying the core design or logic.

## Back-office

Le contenu (textes, projets, images, réseaux) se modifie depuis l'admin
Keystatic : `/keystatic`. Mise en place et mode d'emploi : voir [BACKOFFICE.md](BACKOFFICE.md).
Le contenu est stocké dans `content/*.json` ; les fichiers de `data/` ne font plus
que le relire.

## How to Run the Project

Run the development server:

```bash
npm install
npm run dev
```

## Project Structure

### Pages Folder (App Router)

The `app` folder contains the pages of the website. Each page imports data from the data folder and displays it using reusable components. The website automatically updates when you modify data files.

### 📁 Data

The data folder is where you can update the website content easily.

For example:

- `ProjectsData.tsx` → Contains project information displayed on the website
- `ProjectsDetailsData.tsx` → Contains detailed project descriptions
- `SkillsData.tsx` → Contains skills list
- `NavbarData.tsx` → Contains menu links
- `FooterData.tsx` → Contains footer information
- `ContactData.tsx` → Contains contact information
- `ObsessionData.tsx` → Contains custom section content

👉 If you want to change texts, images, links, or project details, you should edit files inside this folder. You do not need to touch the components logic.

### 📁 Components

The components folder contains all reusable UI components used to build the website pages. These components are imported and used inside the app folder to display content.

Example components include:

- Navigation bar
- Footer
- Project cards
- Skills sections
- Contact sections

You usually do not need to modify these files unless you want to change the design or layout.

