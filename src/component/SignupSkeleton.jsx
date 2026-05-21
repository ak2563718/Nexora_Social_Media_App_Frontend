export default function SignupSkeleton() {
  return (
    <div className="w-full max-w-md mx-auto mt-15">
      <div className="bg-white rounded-lg border border-gray-300 p-8">
        {/* Header Skeleton */}
        <div className="mb-8">
          <div className="h-7 bg-gray-200 rounded w-24 mb-2 animate-pulse"></div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
          </div>
        </div>

        {/* Social Signup Buttons Skeleton */}
        <div className="space-y-3 mb-6">
          <div className="h-12 bg-gray-200 rounded-full animate-pulse"></div>
        </div>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white">
              <div className="h-4 w-8 bg-gray-200 rounded animate-pulse"></div>
            </span>
          </div>
        </div>

        {/* Form Skeleton */}
        <div className="space-y-4">
          {/* Name Input Skeleton */}
          <div className="h-12 bg-gray-200 rounded-full animate-pulse"></div>

          {/* Email Input Skeleton */}
          <div className="h-12 bg-gray-200 rounded-full animate-pulse"></div>

          {/* Username Input Skeleton */}
          <div className="h-12 bg-gray-200 rounded-full animate-pulse"></div>

          {/* Password Input Skeleton */}
          <div className="h-12 bg-gray-200 rounded-full animate-pulse"></div>

          {/* Terms Checkbox Skeleton */}
          <div className="flex items-start gap-2">
            <div className="w-4 h-4 mt-1 bg-gray-200 rounded animate-pulse"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse"></div>
            </div>
          </div>

          {/* Submit Button Skeleton */}
          <div className="h-12 bg-gray-200 rounded-full animate-pulse"></div>
        </div>

        {/* Login Link Skeleton */}
        <div className="mt-6 flex justify-center gap-2">
          <div className="h-4 bg-gray-200 rounded w-28 animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded w-16 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
