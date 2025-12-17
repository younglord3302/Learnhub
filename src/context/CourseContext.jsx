import { createContext, useContext, useState, useEffect } from "react";
import { courses } from "../data/courses";

const CourseContext = createContext();

export function CourseProvider({ children }) {
  const [enrolledCourses, setEnrolledCourses] = useState(() => {
    const saved = localStorage.getItem("enrolledCourses");
    return saved ? JSON.parse(saved) : [];
  });

  const [lessonProgress, setLessonProgress] = useState(() => {
    const saved = localStorage.getItem("lessonProgress");
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem("enrolledCourses", JSON.stringify(enrolledCourses));
  }, [enrolledCourses]);

  useEffect(() => {
    localStorage.setItem("lessonProgress", JSON.stringify(lessonProgress));
  }, [lessonProgress]);

  const enrollCourse = (courseId) => {
    if (!enrolledCourses.includes(courseId)) {
      setEnrolledCourses([...enrolledCourses, courseId]);
    }
  };

  const unenrollCourse = (courseId) => {
    setEnrolledCourses(enrolledCourses.filter((id) => id !== courseId));
    const newProgress = { ...lessonProgress };
    delete newProgress[courseId];
    setLessonProgress(newProgress);
  };

  const isEnrolled = (courseId) => {
    return enrolledCourses.includes(courseId);
  };

  const markLessonComplete = (courseId, lessonId) => {
    setLessonProgress((prev) => ({
      ...prev,
      [courseId]: {
        ...prev[courseId],
        [lessonId]: true,
      },
    }));
  };

  const isLessonComplete = (courseId, lessonId) => {
    return lessonProgress[courseId]?.[lessonId] || false;
  };

  const getCourseProgress = (courseId) => {
    const course = courses.find((c) => c.id === courseId);
    if (!course) return 0;

    const completedLessons = course.lessons.filter(
      (lesson) => lessonProgress[courseId]?.[lesson.id]
    ).length;

    return Math.round((completedLessons / course.lessons.length) * 100);
  };

  const getEnrolledCoursesData = () => {
    return courses.filter((course) => enrolledCourses.includes(course.id));
  };

  return (
    <CourseContext.Provider
      value={{
        enrolledCourses,
        enrollCourse,
        unenrollCourse,
        isEnrolled,
        markLessonComplete,
        isLessonComplete,
        getCourseProgress,
        getEnrolledCoursesData,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
}

export function useCourse() {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error("useCourse must be used within a CourseProvider");
  }
  return context;
}
