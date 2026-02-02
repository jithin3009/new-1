import { useNavigate } from "react-router-dom";

export const useAdminNavigate = () => {
    const navigate = useNavigate();

    return (
        path: string,
        options?: { replace?: boolean; state?: unknown }
    ) => {
        const validPath = path.startsWith("/") ? path : `/${path}`;
        navigate(`/admin${validPath}`, options);
    };
};