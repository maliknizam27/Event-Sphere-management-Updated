
// import { Button } from "@/components/ui/button"
// import {
//     Field,
//     FieldDescription,
//     FieldGroup,
//     FieldLabel,
//     FieldLegend,
//     FieldSeparator,
//     FieldSet,
// } from "@/components/ui/field"
// import { Input } from "@/components/ui/input"

// const RegisterAttendee = () => {

//     const handleSubmit = (e) => {
//         e.preventDefault()

//     }

//     return (
//         <>
//             <div className="w-full max-w-md mx-auto py-30">

//                 <form onSubmit={handleSubmit}>

//                     <FieldGroup>

//                         <FieldSet>

//                             <FieldLegend className="text-xl font-bold">
//                                 Register as Attendee
//                             </FieldLegend>

//                             <FieldDescription>
//                                 Create your account to explore and register for upcoming expos.
//                             </FieldDescription>

//                             <FieldGroup>

//                                 {/* Full Name */}
//                                 <Field>
//                                     <FieldLabel htmlFor="name">
//                                         Full Name
//                                     </FieldLabel>

//                                     <Input
//                                         id="name"
//                                         name="name"
//                                         placeholder="Enter your full name"
//                                         required
//                                     />
//                                 </Field>

//                                 {/* Email */}
//                                 <Field>
//                                     <FieldLabel htmlFor="email">
//                                         Email Address
//                                     </FieldLabel>

//                                     <Input
//                                         id="email"
//                                         name="email"
//                                         type="email"
//                                         placeholder="example@gmail.com"
//                                         required
//                                     />
//                                 </Field>

//                                 {/* Password */}
//                                 <Field>
//                                     <FieldLabel htmlFor="password">
//                                         Password
//                                     </FieldLabel>

//                                     <Input
//                                         id="password"
//                                         name="password"
//                                         type="password"
//                                         placeholder="Create your password"
//                                         required
//                                     />
//                                 </Field>

//                                 {/* Confirm Password */}
//                                 <Field>
//                                     <FieldLabel htmlFor="confirmPassword">
//                                         Confirm Password
//                                     </FieldLabel>

//                                     <Input
//                                         id="confirmPassword"
//                                         name="confirmPassword"
//                                         type="password"
//                                         placeholder="Confirm your password"
//                                         required
//                                     />
//                                 </Field>

//                             </FieldGroup>

//                         </FieldSet>

//                         <FieldSeparator />

//                         <Field orientation="horizontal" className="justify-end">

//                             <Button type="reset" variant="outline">
//                                 Cancel
//                             </Button>

//                             <Button type="submit">
//                                 Register
//                             </Button>

//                         </Field>

//                     </FieldGroup>

//                 </form>

//             </div>
//         </>
//     )
// }

// export default RegisterAttendee

import { Button } from "@/components/ui/button"
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSeparator,
    FieldSet,
} from "@/components/ui/field"

import { Input } from "@/components/ui/input"
import api from "../../services/api"
import { useState, useRef } from "react"
import { useNavigate } from "react-router-dom"

const RegisterAttendee = () => {

    const navigate = useNavigate()

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [image, setImage] = useState(null)

    const fileInputRef = useRef(null)

    // Register Attendee
    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const formData = new FormData()

            formData.append("name", name)
            formData.append("email", email)
            formData.append("password", password)

            if (image) {
                formData.append("image", image)
            }

            const res = await api.post("/register", formData)

            console.log(res)

            // Reset after successful registration
            setName("")
            setEmail("")
            setPassword("")
            setImage(null)

            if (fileInputRef.current) {
                fileInputRef.current.value = ""
            }

        } catch (err) {
            console.error(err)
        }
    }

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#020c0a] px-4 py-12">

            {/* Background Image */}
            <div
                className="absolute inset-0 scale-110 bg-cover bg-center blur-[5px]"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=85')"
                }}
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-[#020c0a]/80" />

            {/* Registration Card */}
            <div className="relative z-10 w-full max-w-md rounded-2xl border border-emerald-900/40 bg-[#04130f]/85 p-7 shadow-2xl backdrop-blur-xl">

                <form onSubmit={handleSubmit} encType="multipart/form-data">

                    <FieldGroup>

                        <FieldSet>

                            <FieldLegend className="text-xl font-bold text-white">
                                Register as Attendee
                            </FieldLegend>

                            <FieldDescription className="text-gray-400">
                                Create your account to explore and register for upcoming expos.
                            </FieldDescription>

                            <FieldGroup>

                                {/* Full Name */}
                                <Field>
                                    <FieldLabel htmlFor="name" className="text-gray-200">
                                        Full Name
                                    </FieldLabel>

                                    <Input
                                        id="name"
                                        name="name"
                                        placeholder="Enter your full name"
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="border-emerald-900/50 bg-[#061b15] text-white placeholder:text-gray-500"
                                    />
                                </Field>

                                {/* Email */}
                                <Field>
                                    <FieldLabel htmlFor="email" className="text-gray-200">
                                        Email Address
                                    </FieldLabel>

                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="example@gmail.com"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="border-emerald-900/50 bg-[#061b15] text-white placeholder:text-gray-500"
                                    />
                                </Field>

                                {/* Password */}
                                <Field>
                                    <FieldLabel htmlFor="password" className="text-gray-200">
                                        Password
                                    </FieldLabel>

                                    <Input
                                        id="password"
                                        name="password"
                                        type="password"
                                        placeholder="Create your password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="border-emerald-900/50 bg-[#061b15] text-white placeholder:text-gray-500"
                                    />
                                </Field>

                                {/* Profile Image */}
                                <Field>
                                    <FieldLabel htmlFor="profileImage" className="text-gray-200">
                                        Profile Image
                                    </FieldLabel>

                                    <Input
                                        ref={fileInputRef}
                                        id="profileImage"
                                        name="image"
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setImage(e.target.files[0] || null)}
                                        className="border-emerald-900/50 bg-[#061b15] text-gray-300 file:text-emerald-400"
                                    />
                                </Field>

                            </FieldGroup>

                        </FieldSet>

                        <FieldSeparator className="bg-emerald-900/50" />

                        {/* Action Buttons */}
                        <Field orientation="horizontal" className="justify-end">

                            {/* Cancel - Go Back */}
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => navigate(-1)}
                                className="border-emerald-900/50 bg-transparent text-white hover:bg-emerald-950"
                            >
                                Cancel
                            </Button>

                            {/* Register */}
                            <Button
                                type="submit"
                                className="bg-emerald-500 font-semibold text-black hover:bg-emerald-400"
                            >
                                Register
                            </Button>

                        </Field>

                    </FieldGroup>

                </form>

            </div>

        </div>
    )
}

export default RegisterAttendee
