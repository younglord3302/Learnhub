import { Link } from "react-router-dom";
import { useCourse } from "../context/CourseContext";

export default function CourseCard({ course }) {
  const { isEnrolled, getCourseProgress } = useCourse();
  const enrolled = isEnrolled(course.id);
  const progress = enrolled ? getCourseProgress(course.id) : 0;

  return (
    <Link
      to={`/course/${course.id}`}
      className="bg-white rounded-2xl shadow-sm hover:shadow-2xl border border-gray-100 transition-all duration-500 overflow-hidden group card-3d relative"
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100" />
        {enrolled && (
          <div className="absolute top-4 left-4 bg-emerald-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1 animate-scale-in">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            Enrolled
          </div>
        )}
        <div className="absolute top-4 right-4 glass text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
          {course.level}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Category */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full uppercase tracking-wide">
            {course.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 line-clamp-2 group-hover:text-indigo-600 transition-colors leading-snug">
          {course.title}
        </h3>

        {/* Instructor */}
        <div className="mt-4 flex items-center">
          <img
            src={course.instructorAvatar}
            alt={course.instructor}
            className="w-8 h-8 rounded-full object-cover ring-2 ring-white shadow-sm"
          />
          <div className="ml-3">
            <span className="text-sm font-medium text-gray-700">
              {course.instructor}
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-4 flex items-center text-sm text-gray-500 gap-4">
          <div className="flex items-center gap-1">
            <div className="flex items-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className={`w-4 h-4 ${star <= Math.floor(course.rating)
                    ? "text-amber-400"
                    : "text-gray-200"
                    }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="font-semibold text-gray-900 ml-1">
              {course.rating}
            </span>
            <span className="text-gray-400">
              ({course.reviewCount.toLocaleString()})
            </span>
          </div>
        </div>

        <div className="mt-2 flex items-center text-sm text-gray-500 gap-3">
          <div className="flex items-center gap-1">
            <svg
              className="w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <svg
              className="w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
            <span>{course.students.toLocaleString()} students</span>
          </div>
        </div>

        {/* Progress bar for enrolled courses */}
        {enrolled && (
          <div className="mt-4 p-3 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
            <div className="flex justify-between text-xs mb-2">
              <span className="font-medium text-gray-700">Your Progress</span>
              <span className="font-bold text-indigo-600">{progress}%</span>
            </div>
            <div className="w-full bg-white rounded-full h-2.5 overflow-hidden shadow-inner">
              <div
                className={`h-2.5 rounded-full transition-all duration-700 ${progress === 100
                  ? "bg-gradient-to-r from-emerald-400 to-emerald-600"
                  : "bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600"
                  }`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Price */}
        <div className="mt-5 pt-5 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              ${course.price}
            </span>
            <span className="text-sm text-gray-400 line-through">
              ${course.originalPrice}
            </span>
          </div>
          <span className="text-xs font-bold text-emerald-700 bg-gradient-to-r from-emerald-50 to-green-50 px-3 py-1.5 rounded-full border border-emerald-200">
            {Math.round((1 - course.price / course.originalPrice) * 100)}% OFF
          </span>
        </div>
      </div>
    </Link>
  );
}
