import { redirect } from "@tanstack/react-router";
import { getCurrentUser } from "../api/user.api";
import { login } from "../store/slice/authSlice";

export const checkAuth = async ({ context }) => {
    try {
        const { queryClient, store } = context;
        const user = await queryClient.ensureQueryData({
            queryKey: ["currentUser"],
            queryFn: getCurrentUser,
        });
        if(!user || !user.user) {
            throw redirect({ to: "/auth" });
        }
        store.dispatch(login(user.user));
        const {isAuthenticated} = store.getState().auth;
        if(!isAuthenticated) {
            throw redirect({ to: "/auth" });
        }
        return true
    } catch (error) {
        if (error && error.to) {
            throw error;
        }
        console.log("Authentication check failed, redirecting to /auth:", error);
        throw redirect({to: "/auth"});
    }
};