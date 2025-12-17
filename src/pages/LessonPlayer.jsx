import { useParams, Link, useNavigate } from "react-router-dom";
import { courses } from "../data/courses";
import { useCourse } from "../context/CourseContext";

export default function LessonPlayer() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const { isEnrolled, markLessonComplete, isLessonComplete } = useCourse();

  const course = courses.find((c) => c.id === parseInt(courseId));
  const lesson = course?.lessons.find((l) => l.id === parseInt(lessonId));
  const lessonIndex = course?.lessons.findIndex(
    (l) => l.id === parseInt(lessonId)
  );

  if (!course || !lesson) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-2xl font-bold mb-4">Lesson not found</h1>
          <Link to="/courses" className="text-indigo-400 hover:text-indigo-300">
            Browse courses
          </Link>
        </div>
      </div>
    );
  }

  if (!isEnrolled(course.id)) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-2xl font-bold mb-4">
            Please enroll in this course first
          </h1>
          <Link
            to={`/course/${course.id}`}
            className="text-indigo-400 hover:text-indigo-300"
          >
            Go to course page
          </Link>
        </div>
      </div>
    );
  }

  const isComplete = isLessonComplete(course.id, lesson.id);
  const prevLesson = lessonIndex > 0 ? course.lessons[lessonIndex - 1] : null;
  const nextLesson =
    lessonIndex < course.lessons.length - 1
      ? course.lessons[lessonIndex + 1]
      : null;

  const handleComplete = () => {
    markLessonComplete(course.id, lesson.id);
    if (nextLesson) {
      navigate(`/lesson/${course.id}/${nextLesson.id}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="flex flex-col lg:flex-row">
        {/* Video Player Section */}
        <div className="flex-1">
          {/* Top Nav */}
          <div className="bg-gray-800 px-4 py-3 flex items-center justify-between">
            <Link
              to={`/course/${course.id}`}
              className="flex items-center text-gray-400 hover:text-white transition-colors"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Back to course
            </Link>
            <h1 className="text-white font-medium truncate max-w-md">
              {course.title}
            </h1>
            <div className="w-24"></div>
          </div>

          {/* Video Player */}
          <div className="aspect-video bg-black">
            <video
              className="w-full h-full"
              controls
              autoPlay
              src={lesson.videoUrl}
            >
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Lesson Info */}
          <div className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <span className="text-sm text-gray-400">
                  Lesson {lessonIndex + 1} of {course.lessons.length}
                </span>
                <h2 className="text-2xl font-bold text-white mt-1">
                  {lesson.title}
                </h2>
                <p className="text-gray-400 mt-2">
                  Duration: {lesson.duration}
                </p>
              </div>
              {isComplete ? (
                <span className="flex items-center text-green-400">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Completed
                </span>
              ) : (
                <button
                  onClick={handleComplete}
                  className="px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
                >
                  Mark as Complete
                </button>
              )}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between pt-6 border-t border-gray-700">
              {prevLesson ? (
                <Link
                  to={`/lesson/${course.id}/${prevLesson.id}`}
                  className="flex items-center text-gray-400 hover:text-white transition-colors"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                  <div>
                    <span className="text-xs text-gray-500 block">
                      Previous
                    </span>
                    <span>{prevLesson.title}</span>
                  </div>
                </Link>
              ) : (
                <div></div>
              )}

              {nextLesson ? (
                <Link
                  to={`/lesson/${course.id}/${nextLesson.id}`}
                  className="flex items-center text-right text-gray-400 hover:text-white transition-colors"
                >
                  <div>
                    <span className="text-xs text-gray-500 block">Next</span>
                    <span>{nextLesson.title}</span>
                  </div>
                  <svg
                    className="w-5 h-5 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              ) : (
                <Link
                  to={`/course/${course.id}`}
                  className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Complete Course
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar - Lesson List */}
        <div className="w-full lg:w-96 bg-gray-800 lg:h-screen lg:overflow-y-auto">
          <div className="p-4 border-b border-gray-700">
            <h3 className="font-semibold text-white">Course Content</h3>
            <p className="text-sm text-gray-400 mt-1">
              {course.lessons.length} lessons
            </p>
          </div>

          <div className="divide-y divide-gray-700">
            {course.lessons.map((l, index) => {
              const isCurrent = l.id === lesson.id;
              const completed = isLessonComplete(course.id, l.id);

              return (
                <Link
                  key={l.id}
                  to={`/lesson/${course.id}/${l.id}`}
                  className={`block p-4 transition-colors ${
                    isCurrent
                      ? "bg-indigo-600/20 border-l-4 border-indigo-500"
                      : "hover:bg-gray-700/50"
                  }`}
                >
                  <div className="flex items-start">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mr-3 ${
                        completed
                          ? "bg-green-500 text-white"
                          : isCurrent
                          ? "bg-indigo-500 text-white"
                          : "bg-gray-600 text-gray-300"
                      }`}
                    >
                      {completed ? (
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      ) : (
                        <span className="text-xs">{index + 1}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4
                        className={`text-sm font-medium truncate ${
                          isCurrent ? "text-white" : "text-gray-300"
                        }`}
                      >
                        {l.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">{l.duration}</p>
                    </div>
                    {isCurrent && (
                      <svg
                        className="w-4 h-4 text-indigo-400 ml-2"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
