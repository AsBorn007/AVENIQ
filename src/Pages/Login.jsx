import axios from "axios";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onsubmitdata = async (data) => {
    try {
      const response = await axios.post("https://dummyjson.com/auth/login", {
        username: data.username,
        password: data.password,
        expiresInMins: 30,
      });

      localStorage.setItem("token", response.data.accessToken);

      navigate("/shop");
    } catch (error) {
      console.log(error.response?.data || error.message);
    }

    const token = localStorage.getItem("token");

    const response = await axios.get("https://dummyjson.com/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log(response.data);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-wider text-gray-900">
            AVENIQ
          </h1>

          <p className="mt-2 text-sm text-gray-500">Your style, your way.</p>
        </div>

        <div className="mb-7">
          <h2 className="text-2xl font-bold text-gray-900">Welcome Back!</h2>

          <p className="mt-2 text-sm text-gray-500">
            Sign in to continue shopping with us.
          </p>
        </div>

        <form onSubmit={handleSubmit(onsubmitdata)} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Username
            </label>

            <input
              type="text"
              placeholder="Enter your username"
              {...register("username", {
                required: "Username is required",
              })}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
            />

            {errors.username && (
              <p className="mt-1 text-sm text-red-500">
                {errors.username.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              {...register("password", {
                required: "Password is required",
              })}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
            />

            {errors.password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-black py-3 font-semibold text-white transition hover:bg-gray-800"
          >
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-gray-400">
          Secure login to your Aveniq account.
        </p>
      </div>
    </div>
  );
};

export default Login;
