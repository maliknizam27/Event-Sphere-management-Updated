// import { useState } from "react"
// import { Button } from "@/components/ui/button"
// import {
//   Field,
//   FieldDescription,
//   FieldGroup,
//   FieldLabel,
//   FieldLegend,
//   FieldSeparator,
//   FieldSet,
// } from "@/components/ui/field"
// import { Input } from "@/components/ui/input";
// import axios from "axios"

// const RegisterExhibitor = () => {
//   const [companyName, setCompanyName] = useState("")
//   const [expoName, setExpoName] = useState("")
//   const [companyLogo, setCompanyLogo] = useState(null)
//   const [companyDocument, setCompanyDocument] = useState(null)
  
//   const handleReset = () => {
//     setCompanyName("")
//     setExpoName("")
//     setCompanyLogo(null)
//     setCompanyDocument(null)
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     try {
//       const formData = new FormData()
//       formData.append("companyName", companyName)
//       formData.append("expoName", expoName)
//       formData.append("companyLogo", companyLogo)
//       formData.append("companyDocument", companyDocument)
//       formData.append("role", "exibitor")

//       const response = await axios.post("/register", formData)

//       console.log(response.data)
//     } catch (error) {
//       console.error(error)
//     }
//   }

//   return (
//     <div className="w-full max-w-2xl mx-auto py-10">
//       <form onSubmit={handleSubmit} onReset={handleReset} className="space-y-6">
//         <FieldGroup>
//           <FieldSet>
//             <FieldLegend className="text-xl font-bold">
//               Company Registration
//             </FieldLegend>

//             <FieldDescription>
//               Register your company as an exhibitor at EventSphere.
//             </FieldDescription>

//             <FieldGroup>
//               <Field>
//                 <FieldLabel htmlFor="companyName">
//                   Company Name
//                 </FieldLabel>

//                 <Input
//                   id="companyName"
//                   name="companyName"
//                   placeholder="Enter your company name"
//                   value={companyName}
//                   onChange={(e) => setCompanyName(e.target.value)}
//                   required
//                 />
//               </Field>
//             </FieldGroup>
//           </FieldSet>

//           <FieldSeparator />


//           <FieldSet>
//             <FieldLegend className="text-xl font-bold">
//               Expo Application
//             </FieldLegend>

//             <FieldDescription>
//               Enter the expo you want to participate in.
//             </FieldDescription>

//             <FieldGroup>
//               <Field>
//                 <FieldLabel htmlFor="expoName">
//                   Expo Name
//                 </FieldLabel>

//                 <Input
//                   id="expoName"
//                   name="expoName"
//                   placeholder="Enter expo name"
//                   value={expoName}
//                   onChange={(e) => setExpoName(e.target.value)}
//                   required
//                 />
//               </Field>
//             </FieldGroup>
//           </FieldSet>

//           <FieldSeparator />


//           <FieldSeparator />

//           <FieldSet>
//             <FieldLegend className="text-xl font-bold">
//               Company Documents
//             </FieldLegend>

//             <FieldDescription>
//               Upload your company logo and supporting documents.
//             </FieldDescription>

//             <FieldGroup>
//               <Field>
//                 <FieldLabel htmlFor="companyLogo">
//                   Company Logo
//                 </FieldLabel>

//                 <Input
//                   id="companyLogo"
//                   name="companyLogo"
//                   type="file"
//                   accept="image/*"
//                   onChange={(e) => setCompanyLogo(e.target.files[0])}
//                   required
//                 />
//               </Field>

//               <Field>
//                 <FieldLabel htmlFor="companyDocument">
//                   Company Documents
//                 </FieldLabel>

//                 <Input
//                   id="companyDocument"
//                   name="companyDocument"
//                   type="file"
//                   accept=".pdf,.doc,.docx"
//                   onChange={(e) => setCompanyDocument(e.target.files[0])}
//                   required
//                 />
//               </Field>
//             </FieldGroup>
//           </FieldSet>

//           {/* Submit */}
//           <Field orientation="horizontal" className="justify-end">
//             <Button type="reset" variant="outline">
//               Cancel
//             </Button>

//             <Button type="submit">
//               Register as Exhibitor
//             </Button>
//           </Field>
//         </FieldGroup>
//       </form>
//     </div>
//   )
// }

// export default RegisterExhibitor

import { useState } from "react"
import { useNavigate } from "react-router-dom"

import { Button } from "@/components/ui/button"

import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSet,
} from "@/components/ui/field"

import { Input } from "@/components/ui/input"
import axios from "axios"

const RegisterExhibitor = () => {

    const navigate = useNavigate()

    const [companyName, setCompanyName] = useState("")
    const [expoName, setExpoName] = useState("")
    const [companyLogo, setCompanyLogo] = useState(null)
    const [companyDocument, setCompanyDocument] = useState(null)

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const formData = new FormData()

            formData.append("companyName", companyName)
            formData.append("expoName", expoName)
            formData.append("companyLogo", companyLogo)
            formData.append("companyDocument", companyDocument)
            formData.append("role", "exibitor")

            const response = await axios.post("/register", formData)

            console.log(response.data)

        } catch (error) {
            console.error(error)
        }
    }

    return (

        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#020c0a] px-4 py-12">

            {/* Background Image */}
            <div
                className="absolute inset-0 scale-110 bg-cover bg-center blur-[6px]"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1920&q=85')"
                }}
            />

            {/* Dark Emerald Overlay */}
            <div className="absolute inset-0 bg-[#020c0a]/80" />

            {/* Green Glow Effects */}
            <div className="absolute top-20 left-10 h-64 w-64 rounded-full bg-emerald-500/10 blur-[100px]" />

            <div className="absolute bottom-20 right-10 h-64 w-64 rounded-full bg-emerald-400/10 blur-[100px]" />

            {/* Registration Form */}
            <div className="relative z-10 w-full max-w-2xl rounded-2xl border border-emerald-900/40 bg-[#04130f]/85 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">

                <form
                    onSubmit={handleSubmit}
                    encType="multipart/form-data"
                    className="space-y-6"
                >

                    <FieldGroup>

                        {/* Company Registration */}
                        <FieldSet>

                            <FieldLegend className="text-xl font-bold text-white">
                                Company Registration
                            </FieldLegend>

                            <FieldDescription className="text-gray-400">
                                Register your company as an exhibitor at EventSphere.
                            </FieldDescription>

                            <FieldGroup>

                                <Field>
                                    <FieldLabel
                                        htmlFor="companyName"
                                        className="text-gray-200"
                                    >
                                        Company Name
                                    </FieldLabel>

                                    <Input
                                        id="companyName"
                                        name="companyName"
                                        placeholder="Enter your company name"
                                        value={companyName}
                                        onChange={(e) =>
                                            setCompanyName(e.target.value)
                                        }
                                        required
                                        className="border-emerald-900/50 bg-[#061b15] text-white placeholder:text-gray-500"
                                    />
                                </Field>

                            </FieldGroup>

                        </FieldSet>

                        {/* Expo Application */}
                        <FieldSet>

                            <FieldLegend className="text-xl font-bold text-white">
                                Expo Application
                            </FieldLegend>

                            <FieldDescription className="text-gray-400">
                                Enter the expo you want to participate in.
                            </FieldDescription>

                            <FieldGroup>

                                <Field>
                                    <FieldLabel
                                        htmlFor="expoName"
                                        className="text-gray-200"
                                    >
                                        Expo Name
                                    </FieldLabel>

                                    <Input
                                        id="expoName"
                                        name="expoName"
                                        placeholder="Enter expo name"
                                        value={expoName}
                                        onChange={(e) =>
                                            setExpoName(e.target.value)
                                        }
                                        required
                                        className="border-emerald-900/50 bg-[#061b15] text-white placeholder:text-gray-500"
                                    />
                                </Field>

                            </FieldGroup>

                        </FieldSet>

                        {/* Company Documents */}
                        <FieldSet>

                            <FieldLegend className="text-xl font-bold text-white">
                                Company Documents
                            </FieldLegend>

                            <FieldDescription className="text-gray-400">
                                Upload your company logo and supporting documents.
                            </FieldDescription>

                            <FieldGroup>

                                {/* Company Logo */}
                                <Field>
                                    <FieldLabel
                                        htmlFor="companyLogo"
                                        className="text-gray-200"
                                    >
                                        Company Logo
                                    </FieldLabel>

                                    <Input
                                        id="companyLogo"
                                        name="companyLogo"
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) =>
                                            setCompanyLogo(e.target.files[0])
                                        }
                                        required
                                        className="border-emerald-900/50 bg-[#061b15] text-gray-300 file:text-emerald-400"
                                    />
                                </Field>

                                {/* Company Documents */}
                                <Field>
                                    <FieldLabel
                                        htmlFor="companyDocument"
                                        className="text-gray-200"
                                    >
                                        Company Documents
                                    </FieldLabel>

                                    <Input
                                        id="companyDocument"
                                        name="companyDocument"
                                        type="file"
                                        accept=".pdf,.doc,.docx"
                                        onChange={(e) =>
                                            setCompanyDocument(e.target.files[0])
                                        }
                                        required
                                        className="border-emerald-900/50 bg-[#061b15] text-gray-300 file:text-emerald-400"
                                    />
                                </Field>

                            </FieldGroup>

                        </FieldSet>

                        {/* Action Buttons */}
                        <Field
                            orientation="horizontal"
                            className="justify-end"
                        >

                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => navigate(-1)}
                                className="border-emerald-900/50 bg-transparent text-white hover:bg-emerald-950"
                            >
                                Cancel
                            </Button>

                            <Button
                                type="submit"
                                className="bg-emerald-500 font-semibold text-black hover:bg-emerald-400"
                            >
                                Register as Exhibitor
                            </Button>

                        </Field>

                    </FieldGroup>

                </form>

            </div>

        </div>
    )
}

export default RegisterExhibitor
  