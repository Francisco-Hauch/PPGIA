import { useEffect } from "react";
import { useNavigate } from "react-router";

const target = `${import.meta.env.BASE_URL}pt`;

export const meta = () => [{ httpEquiv: "refresh", content: `0; url=${target}` }, { title: "…" }];

export default function Redirect() {
  const navigate = useNavigate();
  useEffect(() => {
    void navigate("/pt", { replace: true });
  }, [navigate]);
  return <a href={target}>{target}</a>;
}
