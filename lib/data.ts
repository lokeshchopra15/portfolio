"use client"

import type { Project, CodeSnippet, Technology, Experience, Education, Achievement } from "@/lib/types"

export const projects: Project[] = [
  {
    title: "AI Travel Agent Planner",
    description:
      "AI-powered travel planner that generates complete day-by-day itineraries with route & pace alignment, budget breakdowns, curated hotel and dining picks, packing checklists, and an Ask AI Travel Agent concierge.",
    techStack: ["React", "Vite", "Python", "Flask", "Google Gemini AI", "Docker"],
    githubUrl: "https://github.com/lokeshchopra15/aitravelagentplanner",
    image: "/images/projects/ai-travel-planner.jpg",
  },
  {
    title: "TalentSense AI",
    description:
      "Agentic AI resume analyzer and recruitment assistant built with Spring Boot and LangChain4j that scores candidates (0–100) against job descriptions, breaks down skill gaps, and generates interview Q&A prep and Excel reports.",
    techStack: ["Java 17", "Spring Boot", "LangChain4j", "Apache PDFBox", "HTML5", "CSS3", "Docker"],
    githubUrl: "https://github.com/lokeshchopra15/talentscout-ai",
    image: "/images/projects/talentscout-ai.jpg",
  },
  {
    title: "Full-Stack LMS Platform",
    description:
      "Full-stack Learning Management System with JWT authentication, course management, RESTful APIs, and relational database persistence built with React, Express.js, MySQL, and Sequelize.",
    techStack: ["React", "Node.js", "Express.js", "MySQL", "Sequelize", "JWT"],
    githubUrl: "https://github.com/lokeshchopra15/mern",
    image: "/images/projects/mern-lms.jpg",
  },
  {
    title: "Employee Complaint Chatbot",
    description:
      "Smart employee complaint chatbot system built with Flask and MongoDB supporting anonymous and open chat submissions, automated email notifications, sensitive issue detection, and an admin triage dashboard.",
    techStack: ["Python", "Flask", "MongoDB", "HTML", "CSS"],
    githubUrl: "https://github.com/lokeshchopra15/complaint-chatbot",
    image: "/images/projects/complaint-chatbot.jpg",
  },
  {
    title: "E-Commerce Platform",
    description:
      "Full-stack e-commerce web application featuring Redux Toolkit state management, interactive analytics charts, Cloudinary media uploads, JWT authentication, and a Node.js + MongoDB backend.",
    techStack: ["React", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com/lokeshchopra15/E-commerce-quadB",
    image: "/images/projects/ecommerce-platform.jpg",
  },
  {
    title: "CGC Jhanjeri Campus ERP",
    description:
      "Centralized college campus portal and digital hub for students, faculty, and staff featuring institutional resources, login/registration portals, and academic notices.",
    techStack: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/lokeshchopra15/CGCJhanjeriERP",
    image: "/images/projects/campus-erp.jpg",
  },
];
  

export const codeSnippets: CodeSnippet[] = [
  {
    title: "Binary Search Algorithm",
    description: "Efficient implementation of the binary search algorithm in JavaScript.",
    language: "JavaScript",
    code: `// Binary Search implementation in JavaScript
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (arr[mid] === target) {
      return mid; // Target found
    } else if (arr[mid] < target) {
      left = mid + 1; // Search in the right half
    } else {
      right = mid - 1; // Search in the left half
    }
  }
  
  return -1; // Target not found
}

// Example usage
const sortedArray = [1, 3, 5, 7, 9, 11, 13, 15, 17];
const targetValue = 7;
const result = binarySearch(sortedArray, targetValue);

console.log(\`Found \${targetValue} at index: \${result}\`);`,
  },
  {
    title: "Merge Sort Algorithm",
    description: "Implementation of the merge sort algorithm in Python.",
    language: "Python",
    code: `# Merge Sort implementation in Python
def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    
    # Divide the array into two halves
    mid = len(arr) // 2
    left_half = arr[:mid]
    right_half = arr[mid:]
    
    # Recursively sort both halves
    left_half = merge_sort(left_half)
    right_half = merge_sort(right_half)
    
    # Merge the sorted halves
    return merge(left_half, right_half)

def merge(left, right):
    result = []
    i = j = 0
    
    # Compare elements from both arrays and add the smaller one to the result
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    
    # Add remaining elements
    result.extend(left[i:])
    result.extend(right[j:])
    
    return result

# Example usage
unsorted_array = [38, 27, 43, 3, 9, 82, 10]
sorted_array = merge_sort(unsorted_array)
print(f"Sorted array: {sorted_array}")`,
  },
  {
    title: "React Custom Hook",
    description: "A custom React hook for managing local storage state.",
    language: "TypeScript",
    code: `// useLocalStorage.ts - Custom React hook for managing local storage
import { useState, useEffect } from 'react';

function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  // Get stored value from localStorage or use initialValue
  const readValue = (): T => {
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(\`Error reading localStorage key "\${key}":\`, error);
      return initialValue;
    }
  };

  // State to store our value
  const [storedValue, setStoredValue] = useState<T>(readValue);

  // Return a wrapped version of useState's setter function that
  // persists the new value to localStorage
  const setValue = (value: T) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      // Save state
      setStoredValue(valueToStore);
      
      // Save to localStorage
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.warn(\`Error setting localStorage key "\${key}":\`, error);
    }
  };

  useEffect(() => {
    setStoredValue(readValue());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return [storedValue, setValue];
}

export default useLocalStorage;

// Example usage:
// const [theme, setTheme] = useLocalStorage('theme', 'dark');`,
  },
  {
    title: "Node.js API Endpoint",
    description: "A RESTful API endpoint implementation using Express.js.",
    language: "JavaScript",
    code: `// Express.js API endpoint for user authentication
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// User login endpoint
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    // Send response
    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;`,
  },
]

export const technologies: Technology[] = [
  {
    name: "JavaScript",
    category: "Programming Languages",
    experience: "3+ years",
    proficiency: 90,
  },
  {
    name: "TypeScript",
    category: "Programming Languages",
    experience: "2+ years",
    proficiency: 85,
  },
  {
    name: "Python",
    category: "Programming Languages",
    experience: "3+ years",
    proficiency: 80,
  },
  {
    name: "Java",
    category: "Programming Languages",
    experience: "2+ years",
    proficiency: 75,
  },
  {
    name: "C++",
    category: "Programming Languages",
    experience: "2+ years",
    proficiency: 70,
  },
  {
    name: "React.js",
    category: "Frontend Technologies",
    experience: "2+ years",
    proficiency: 90,
  },
  {
    name: "Next.js",
    category: "Frontend Technologies",
    experience: "1+ year",
    proficiency: 85,
  },
  {
    name: "Tailwind CSS",
    category: "Frontend Technologies",
    experience: "2+ years",
    proficiency: 90,
  },
  {
    name: "Node.js",
    category: "Backend Development",
    experience: "2+ years",
    proficiency: 85,
  },
  {
    name: "Express.js",
    category: "Backend Development",
    experience: "2+ years",
    proficiency: 85,
  },
  {
    name: "Flask",
    category: "Backend Development",
    experience: "1+ year",
    proficiency: 75,
  },
  {
    name: "PostgreSQL",
    category: "Databases",
    experience: "2+ years",
    proficiency: 80,
  },
  {
    name: "MongoDB",
    category: "Databases",
    experience: "1+ year",
    proficiency: 75,
  },
  {
    name: "MySQL",
    category: "Databases",
    experience: "2+ years",
    proficiency: 80,
  },
  {
    name: "Supabase",
    category: "Databases",
    experience: "1+ year",
    proficiency: 70,
  },
  {
    name: "Azure",
    category: "Cloud & DevOps",
    experience: "1+ year",
    proficiency: 75,
  },
  {
    name: "Docker",
    category: "Cloud & DevOps",
    experience: "1+ year",
    proficiency: 70,
  },
  {
    name: "CI/CD",
    category: "Cloud & DevOps",
    experience: "1+ year",
    proficiency: 65,
  },
  {
    name: "Git",
    category: "Version Control",
    experience: "3+ years",
    proficiency: 90,
  },
]

export const experience: Experience[] = [
  {
    title: "Freelance Full-Stack & AI Software Developer",
    company: "Freelancing (Remote · Global Clients)",
    period: "3+ Years",
    responsibilities: [
      "Architected, built, and delivered 100+ web applications spanning SaaS dashboards, AI-powered assistants, e-commerce platforms, and custom business portals.",
      "Engineered scalable backends and RESTful APIs using Node.js, Express.js, Python Flask, Java Spring Boot, MongoDB, PostgreSQL, and MySQL.",
      "Built responsive, interactive frontends with React, Next.js, TypeScript, and Tailwind CSS with Dockerized deployments and CI/CD workflows.",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "Python", "Flask", "Java", "Spring Boot", "MongoDB", "Docker"],
  },
]

export const education: Education[] = [
  {
    degree: "B.Tech in Computer Science",
    institution: "Chandigarh Group of Colleges (CGC), Mohali",
    period: "Aug 2021 – May 2025",
    description:
      "Gold Medalist with GPA: 8.7/10.0. Focused on Data Structures, Algorithms, System Design, DBMS, Operating Systems, and Software Engineering.",
    achievements: [
      "Gold Medalist for Academic Excellence",
      "Ranked in top 5% of the class",
      "Active member of the college coding club",
    ],
  },
]

export const achievements: Achievement[] = [
  {
    title: "Gold Medalist – Academic Excellence",
    issuer: "CGC Jhanjeri",
    date: "2025",
    description: "Awarded gold medal for outstanding academic performance throughout the B.Tech program.",
  },
  {
    title: "Silver Medalist – Skill India State Level Competition",
    issuer: "Skill India",
    date: "2024",
    description:
      "Secured silver medal in the Industry 4.0 Domain at the state level competition organized by Skill India.",
  },
  {
    title: "Ranked 12th – DSA Contest",
    issuer: "NxtWave",
    date: "2025",
    description: "Secured 12th position in the national level Data Structures and Algorithms contest.",
  },
  {
    title: "1300+ DSA Problems Solved",
    issuer: "Various Coding Platforms",
    date: "2021-2025",
    description:
      "Solved over 1300 Data Structures and Algorithms problems across various coding platforms like LeetCode, HackerRank, and CodeChef.",
  },
  {
    title: "NxtWave Industry-Ready Certification (IRC)",
    issuer: "NxtWave",
    date: "2023",
    description:
      "Completed the Industry-Ready Certification program with distinction, focusing on full-stack development and cloud technologies.",
  },
]

