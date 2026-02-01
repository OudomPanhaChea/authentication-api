"use client";
import { LoginTypes } from "@/types/type";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useState } from "react";

const LoginForm = () => {
  const router = useRouter();
  const [values, setValues] = useState<LoginTypes>({
    email: "",
    password: "",
  });

  const handleChanges = (e: ChangeEvent<HTMLInputElement>) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await axios.post("auth/login", values);
      if (response.status === 200) {
        router.push("/");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="shadow-lg px-8 py-5 border w-96">
        <h2 className="text-lg font-bold mb-4">Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700">
              Email
            </label>
            <input
              type="text"
              placeholder="Enter Email"
              name="email"
              onChange={handleChanges}
              className="w-full px-3 py-2 border"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="password" className="block text-gray-700">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter Password"
              name="password"
              onChange={handleChanges}
              className="w-full px-3 py-2 border"
            />
          </div>
          <button className="w-full bg-green-600 text-white py-2">
            Submit
          </button>
        </form>
        <div className="w-full flex justify-center">
          <div className="text-center flex gap-1 mt-4">
            <p>{`Don't have account?`}</p>
            <Link href={"/register"} className="text-blue-500">
              Signup
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
