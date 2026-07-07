interface AvatarProps {
  userName: string;
  imageUrl?: string;
  alt?: string;
}

// mirafoc_dashboard/code.html asosida
// Foydalanuvchi avatari, fallback holda ismning boshlang'ich harfini ko'rsatadi.
export default function Avatar({
  userName,
  imageUrl,
  alt,
}: AvatarProps) {
  const initial = userName.trim().charAt(0).toUpperCase() || "M";

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={alt ?? `${userName} avatar`}
        className="h-10 w-10 rounded-full border-2 border-surface-container-high object-cover"
      />
    );
  }

  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-surface-container-high bg-primary-container text-on-primary-container font-bold">
      {initial}
    </div>
  );
}
