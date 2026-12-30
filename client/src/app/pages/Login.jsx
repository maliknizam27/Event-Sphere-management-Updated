// import { Button } from "@/components/ui/button"
// import {
//   Field,
//   FieldDescription,
//   FieldGroup,
//   FieldLabel,
//   FieldSet,
// } from "@/components/ui/field"
// import { Input } from "@/components/ui/input"

// import { Link } from "react-router-dom"

// const Login = () => {

//   const handleSubmit = (e) => {
//     e.preventDefault()

   
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-muted/40 p-4">

//       <div className="w-full max-w-md bg-background border rounded-xl shadow-sm p-8">

//         {/* Heading */}
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-bold tracking-tight">
//             EventSphere
//           </h1>

//           <p className="text-muted-foreground mt-2">
//             Welcome back! Login to your account.
//           </p>
//         </div>

//         <form onSubmit={handleSubmit}>

//           <FieldGroup>

//             <FieldSet>

//               <FieldGroup>

//                 {/* Email */}
//                 <Field>
//                   <FieldLabel htmlFor="email">
//                     Email Address
//                   </FieldLabel>

//                   <Input
//                     id="email"
//                     name="email"
//                     type="email"
//                     placeholder="example@gmail.com"
//                     required
//                   />
//                 </Field>

//                 {/* Password */}
//                 <Field>
//                   <div className="flex items-center justify-between">
//                     <FieldLabel htmlFor="password">
//                       Password
//                     </FieldLabel>

//                     <Link
//                       to="/forgot-password"
//                       className="text-sm text-primary hover:underline"
//                     >
//                       Forgot Password?
//                     </Link>
//                   </div>

//                   <Input
//                     id="password"
//                     name="password"
//                     type="password"
//                     placeholder="Enter your password"
//                     required
//                   />
//                 </Field>

//               </FieldGroup>

//             </FieldSet>

//             {/* Login Button */}
//             <Button type="submit" className="w-full">
//               Login
//             </Button>

//             {/* Register Link */}
//             <FieldDescription className="text-center">
//               Don't have an account?{" "}
//               <Link
//                 to="/registerAttendee"
//                 className="text-primary font-medium hover:underline"
//               >
//                 Register Now
//               </Link>
//             </FieldDescription>

//           </FieldGroup>

//         </form>

//       </div>

//     </div>
//   )
// }

// export default Login
/*
From Uiverse.io by KapeParaguay - https://uiverse.io
MIT License, Copyright (c) KapeParaguay (Fabrizio), KapeParaguay (Fabrizio)
*/
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { X, Mail, Lock } from "lucide-react";

const styles = `
  .login-card {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
    max-width: 440px;
    padding: 32px;
    border-radius: 20px;
    background: linear-gradient(135deg, #111111 0%, #3f3f46 55%, #71717a 100%);
    box-shadow: 0 20px 45px rgba(0, 0, 0, 0.25);
    transition: background 0.35s ease;
  }

  .login-card:hover {
    background: linear-gradient(135deg, #000000 0%, #27272a 55%, #52525b 100%);
  }

  .field-box {
    display: flex;
    align-items: center;
    height: 48px;
    padding: 0 16px;
    border-radius: 999px;
    border: 1.5px solid #d4d4d8;
    background: #ffffff;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .field-box:focus-within {
    border-color: #000000;
    box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.25);
  }

  .field-input {
    width: 100%;
    height: 100%;
    margin-left: 10px;
    border: none;
    outline: none;
    background: transparent;
    color: #111111;
    font-size: 14px;
  }

  .login-btn {
    width: 100%;
    height: 48px;
    margin: 16px 0 8px;
    border-radius: 999px;
    border: 2px solid #ffffff;
    background: transparent;
    color: #ffffff;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0.5px;
    cursor: pointer;
    box-shadow: inset 0 0 0 0 #ffffff;
    transition: color 0.4s ease, box-shadow 0.4s ease, transform 0.15s ease;
  }

  .login-btn:hover {
    color: #111111;
    box-shadow: inset 0 -100px 0 0 #ffffff;
  }

  .login-btn:active {
    transform: scale(0.97);
  }
`;

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login data:", formData);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-zinc-100 px-3 py-10">
      <style>{styles}</style>

      <form onSubmit={handleSubmit} className="login-card">
        <button
          type="button"
          onClick={() => navigate("/")}
          aria-label="Close"
          className="absolute right-5 top-5 rounded-full p-1.5 text-zinc-300 hover:bg-white/10 hover:text-white transition"
        >
          <X size={20} />
        </button>

        <div className="mb-2 text-center">
          <h1 className="text-2xl font-bold text-white">EventSphere</h1>
          <p className="mt-1 text-sm text-zinc-300">
            Welcome back! Login to your account.
          </p>
        </div>

        <label className="text-sm font-semibold text-white">Email Address</label>
        <div className="field-box">
          <Mail size={18} className="text-zinc-600 shrink-0" />
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="example@gmail.com"
            className="field-input"
          />
        </div>

        <div className="mt-1 flex items-center justify-between">
          <label className="text-sm font-semibold text-white">Password</label>
          <Link
            to="/forgot-password"
            className="text-sm font-medium text-white hover:underline underline-offset-4"
          >
            Forgot Password?
          </Link>
        </div>
        <div className="field-box">
          <Lock size={18} className="text-zinc-600 shrink-0" />
          <input
            type="password"
            name="password"
            required
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            className="field-input"
          />
        </div>

        <button type="submit" className="login-btn">
          Login
        </button>

        <p className="text-center text-sm text-zinc-200">
          Don&apos;t have an account?{" "}
          <Link
            to="/registerAttendee"
            className="font-semibold text-white underline underline-offset-4"
          >
            Register Now
          </Link>
        </p>
      </form>
    </div>
  );
}