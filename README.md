# Registration Form creation - steps


1. create react project using command : npm create vite@latest project-name -- --template react
2. Clean Up unwanted codes
3. Run the react app using command : npm run dev
4. Installing third party libraries.
     - Material UI - npm install @mui/material @emotion/react @emotion/styled
     - React Icons - npm install react-icons --save
     - React Bootstrap cdn link
5. Create Components :
     - Create page folder 
     - Create component folder
6. Setup url/path for components
     - install react-router-dom : npm i react-router-dom 
7. Design Pages
8. Add Formik & Yup (for form handing & validation) : npm install formik yup
     - Use Formik for handleBlur, handleChange, handleSubmit, handleReset.
     - Use Yup for validation schema (e.g., required fields, regex for mobile, email format).
9. Test the form
     - Run with npm run dev.
     - Run with npm run dev.
10. Deploy ( GitHub Pages / Vercel)