import { usePostsData } from "@/hooks/queries/use-posts-data";
import Fallback from "../fallback";
import Loader from "../loader";
import PostItem from "./post-item";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

export default function PostFeed() {
  const { data, error, isPending } = usePostsData();
  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView) {
      //데이터 추가
    }
  }, [inView]);

  if (error) return <Fallback />;
  if (isPending) return <Loader />;

  return (
    <div className="flex flex-col gap-10">
      {data.map((post) => (
        <PostItem key={post.id} {...post} />
      ))}
      <div ref={ref}></div>
    </div>
  );
}
