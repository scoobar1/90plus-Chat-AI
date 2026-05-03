export function ConversationSkeleton() {
  return (
    <div className="space-y-2.5 animate-pulse">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="relative p-3.5 rounded-2xl overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '0.5px solid rgba(255,255,255,0.08)',
          }}
        >
          {/* Shimmer Effect */}
          <div
            className="absolute inset-0 shimmer"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)',
              animation: 'shimmer 2s infinite',
            }}
          />

          <div className="relative flex items-start gap-2.5">
            {/* Icon Skeleton */}
            <div
              className="flex-shrink-0 w-8 h-8 rounded-lg"
              style={{
                background: 'rgba(255,255,255,0.06)',
              }}
            />

            <div className="flex-1 min-w-0">
              {/* Title Skeleton */}
              <div
                className="h-3.5 rounded-full mb-2"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  width: `${60 + Math.random() * 30}%`,
                }}
              />
              {/* Date Skeleton */}
              <div
                className="h-2.5 rounded-full"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  width: '40%',
                }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function UserProfileSkeleton() {
  return (
    <div
      className="mb-6 p-4 rounded-2xl animate-pulse"
      style={{
        background: 'rgba(255,255,255,0.05)',
        border: '0.5px solid rgba(255,255,255,0.1)',
      }}
    >
      <div className="flex items-center gap-3">
        {/* Avatar Skeleton */}
        <div
          className="relative w-12 h-12 rounded-full"
          style={{
            background: 'rgba(255,255,255,0.1)',
          }}
        />

        <div className="flex-1">
          {/* Name Skeleton */}
          <div
            className="h-4 rounded-full mb-2"
            style={{
              background: 'rgba(255,255,255,0.1)',
              width: '60%',
            }}
          />
          {/* Status Skeleton */}
          <div
            className="h-3 rounded-full"
            style={{
              background: 'rgba(255,255,255,0.08)',
              width: '40%',
            }}
          />
        </div>

        {/* Counter Skeleton */}
        <div
          className="w-16 h-8 rounded-full"
          style={{
            background: 'rgba(255,255,255,0.08)',
          }}
        />
      </div>
    </div>
  );
}
