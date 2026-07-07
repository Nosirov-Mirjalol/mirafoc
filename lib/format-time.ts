export function formatRelativeTime(dateString: string): string {
  const now = new Date();
  const then = new Date(dateString);

  if (Number.isNaN(then.getTime())) {
    return "unknown";
  }

  const diffMs = now.getTime() - then.getTime();
  const diffMinutes = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMinutes < 1) {
    return "just now";
  }

  if (diffMinutes < 60) {
    return `${diffMinutes}m ago`;
  }

  if (diffHours < 24) {
    return `${diffHours}h ago`;
  }

  if (diffDays === 1) {
    return "yesterday";
  }

  return `${diffDays} days ago`;
}
