import { useGetCourseDetailWithStatusQuery } from "@/features/api/purchaseApi";

import { useParams, Navigate } from "react-router-dom";

const PurchaseCourseProtectedRoute = ({ children }) => {
  const { courseId } = useParams();
  const { data, isLoading, error } = useGetCourseDetailWithStatusQuery(courseId);

  if (isLoading) return <p>Loading...</p>;
  if (error || !data) return <p>Error fetching course details...</p>;

  return data?.purchased ? children : <Navigate to={`/course-detail/${courseId}`} />;
};

export  default PurchaseCourseProtectedRoute;