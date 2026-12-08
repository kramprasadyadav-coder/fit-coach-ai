# Fit Coach AI

App Name: AI Powered Fitness Assistant Coach

Build a smart, AI-powered fitness assistant application that understands the user’s personality, body metrics, and fitness behavior, and provides personalized exercise, nutrition, and recovery guidance on a daily basis.

Core Idea:
The system should continuously analyze the user’s personality, fitness goals, activity level, and body mass to suggest exercises and diet plans that best suit the user’s physical condition and mental traits. The AI should behave like a personal fitness coach.

Target Users:
• Fitness beginners
• Intermediate fitness enthusiasts
• Users looking for personalized, AI-driven fitness guidance

Key Features & Functionality:

1. User Profile & Personality Analysis
   - Collect user details: name, age, gender, height, weight
   - Collect fitness goals (weight loss, muscle gain, flexibility, endurance)
   - Ask behavioral and personality-based questions (motivation level, discipline, stress level, workout preference)
   - Use AI to analyze the user’s personality and fitness mindset

2. AI-Based Exercise Recommendation
   - Suggest daily workout plans based on:
     • User personality (active, lazy, disciplined, stressed, beginner-friendly)
     • Body Mass Index (BMI)
     • Fitness goals and physical condition
   - Adapt exercise difficulty gradually
   - Recommend cardio, strength, flexibility, or rest-day activities

3. Nutrition & Diet Planning
   - Generate daily diet plans based on:
     • User personality (food preferences, consistency level)
     • BMI and calorie needs
     • Fitness goals
   - Suggest meal timing, hydration tips, and healthy alternatives
   - Provide vegetarian and non-vegetarian options

4. Body Condition Analysis
   - Automatically calculate BMI
   - Explain user’s body condition (underweight, normal, overweight, obese)
   - Provide health insights in simple language

5. Recovery & Rest Guidance
   - Suggest rest days based on workout intensity
   - Recommend sleep duration and recovery time
   - Advise stretching, meditation, or light activity based on stress and fatigue levels

6. AI Coach Interaction
   - Chat-based AI fitness coach powered by ChatGPT API
   - User can ask questions like:
     “What exercise suits me today?”
     “What should I eat tonight?”
     “Do I need rest today?”
   - AI replies with motivation, fitness tips, and personalized guidance

7. Dashboard
   - Daily workout plan
   - Diet suggestions
   - BMI and body condition summary
   - Rest and recovery recommendations
   - Progress tracking (basic level)

Technology Stack:
• Frontend: HTML, CSS, JavaScript / React
• Backend: Node.js / Python (Flask)
• AI Integration: OpenAI ChatGPT API
• Database: Firebase / MongoDB
• Authentication: Email & Google login
• Responsive design for mobile and desktop

Design & UX:
• Clean, modern fitness UI
• Calm and motivating color palette
• Smooth animations and transitions
• Easy-to-understand insights for beginners
• Professional fonts and icons

Output Required:
• Complete, well-structured source code
• Component-based architecture
• Sample AI prompt logic for personality-based fitness advice
• Clear comments and explanations for beginners
• Basic deployment instructions

Generate the full implementation and explain each major section clearly.🔹 AI APP PROMPT: AI Powered Fitness Assistant Coach

Role Prompt:

You are an expert AI Fitness Coach, UI/UX Designer, and Health Recommendation System.
Design an interactive AI Powered Fitness Assistant Coach mobile/web application with intelligent workout and nutrition planning.

🔹 App Name

AI Powered Fitness Assistant Coach

🔹 App Objective

Build an AI-based fitness coaching app that helps users achieve their fitness goals by selecting personalized workout plans and nutrition diets based on their body goal.

🔹 Home Page (First Screen)

Design a clean, modern fitness-themed interface with three main goal options, displayed as large clickable cards with fitness images/icons:

🏋️ Bulk (Muscle Gain)

🔥 Cut (Fat Reduction & Muscle Definition)

⚖️ Weight Loss

Each option should include:

Motivational tagline

Relevant gym/fitness background image

Smooth animation on selection

🔹 Second Page: Workout Plan Selection

After the user selects a goal (Bulk / Cut / Weight Loss), show workout category options as image cards with icons and short descriptions:

Full Body Workout

Lower Body Workout

Shoulder Workout

Chest Workout

Abs Workout

Back Workout

Leg Workout

✔ Each workout card should include:

High-quality fitness image

Muscle-group highlight

Hover or tap animation

🔹 Third Page: Exercise Recommendations

After selecting a workout plan, display a list of exercises specific to the chosen goal and workout type.

Each exercise section should contain:

Animated male fitness emoji / avatar demonstrating the movement

Exercise name

Sets & reps (AI-optimized)

Difficulty level (Beginner / Intermediate / Advanced)

📌 Example:

Push-ups

Bench Press

Squats

Shoulder Press

Plank

Animations should visually guide the correct posture.

🔹 Fourth Page: AI-Based Nutrition Diet Plan

After exercises, generate a personalized nutrition plan based on:

Selected goal (Bulk / Cut / Weight Loss)

Selected workout type

Each diet plan should include:

Breakfast

Lunch

Snacks

Dinner

Protein / Carb / Fat ratio

🍎 Example:

Bulk: High-protein & calorie surplus meals

Cut: Lean protein, low carbs, calorie deficit

Weight Loss: Balanced diet with fiber & hydration tips

Use food images and clean card layouts.

🔹 AI Features to Highlight

Smart goal-based workout recommendation

Adaptive nutrition planning

Animated exercise guidance

Beginner-friendly UI

Fitness motivation messages

🔹 Design Style

Modern gym theme

Dark/light mode support

Smooth transitions & animations

Simple and user-friendly navigation

🔹 Expected Output

Generate:

UI screens

Workout flow logic

Exercise animations

Diet recommendation content

Fitness-themed visuals

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/218b4ae6-e3b2-46f5-a7ed-52d6ae0d7c27).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
