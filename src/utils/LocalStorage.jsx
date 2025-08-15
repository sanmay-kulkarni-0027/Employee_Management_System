

const employees = [
  {
    "id": 1,
    "firstName": "Amit",
    "email": "employee1@example.com",
    "password": "123",
    "taskNumbers": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "title": "Design Homepage",
        "description": "Create wireframes for the new company homepage.",
        "date": "2025-08-14",
        "category": "Design",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Fix Login Bug",
        "description": "Resolve the issue preventing users from logging in.",
        "date": "2025-08-15",
        "category": "Development",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Update Product List",
        "description": "Add 5 new products to the inventory list.",
        "date": "2025-08-17",
        "category": "Content",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 2,
    "firstName": "Priya",
    "email": "employee2@example.com",
    "password": "123",
    "taskNumbers": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "title": "Prepare Sales Report",
        "description": "Generate the sales report for Q2.",
        "date": "2025-08-14",
        "category": "Analytics",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Client Meeting",
        "description": "Discuss project requirements with the client.",
        "date": "2025-08-16",
        "category": "Meetings",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Website SEO Audit",
        "description": "Analyze website SEO and prepare suggestions.",
        "date": "2025-08-18",
        "category": "SEO",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      },
      {
        "title": "Update Privacy Policy",
        "description": "Revise privacy policy to meet new compliance rules.",
        "date": "2025-08-19",
        "category": "Legal",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 3,
    "firstName": "Rohan",
    "email": "employee3@example.com",
    "password": "123",
    "taskNumbers": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "title": "Database Backup",
        "description": "Backup all customer data for August.",
        "date": "2025-08-14",
        "category": "Database",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "API Documentation",
        "description": "Update API documentation with new endpoints.",
        "date": "2025-08-15",
        "category": "Documentation",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Email Newsletter",
        "description": "Design and send out August's company newsletter.",
        "date": "2025-08-16",
        "category": "Marketing",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 4,
    "firstName": "Neha",
    "email": "employee4@example.com",
    "password": "123",
    "taskNumbers": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "title": "Server Migration",
        "description": "Migrate hosting from old server to new VPS.",
        "date": "2025-08-14",
        "category": "IT",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Test Payment Gateway",
        "description": "Perform end-to-end testing of payment gateway.",
        "date": "2025-08-15",
        "category": "QA",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Write Blog Post",
        "description": "Publish a blog post about new features.",
        "date": "2025-08-16",
        "category": "Content",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Fix Mobile Layout",
        "description": "Adjust CSS for better mobile view.",
        "date": "2025-08-18",
        "category": "UI/UX",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  },
  {
    "id": 5,
    "firstName": "Kiran",
    "email": "employee5@example.com",
    "password": "123",
    "taskNumbers": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "title": "Inventory Check",
        "description": "Verify stock levels in the warehouse.",
        "date": "2025-08-14",
        "category": "Inventory",
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Customer Feedback Survey",
        "description": "Create a survey to gather feedback.",
        "date": "2025-08-15",
        "category": "Customer Service",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Bug Fix in Chat System",
        "description": "Resolve message delay issue.",
        "date": "2025-08-16",
        "category": "Development",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ]
  }
];


const admin = [
  {
    id: 1,
    firstName: "Amit",
    email: "admin@example.com",
    password: "123"
  }
];

export const setLocalStorage=()=>{
   localStorage.setItem('employees',JSON.stringify(employees))
   localStorage.setItem('admin',JSON.stringify(admin))
}

export const getLocalStorage=()=>{
    const employees= JSON.parse(localStorage.getItem('employees'))
    const admin= JSON.parse(localStorage.getItem('admin'))
    // console.log(employees,admin)
    return {employees,admin}
   
}