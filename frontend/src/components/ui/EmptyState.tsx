export const EmptyState = ({ icon, title, description }: { icon: string, title: string, description: string }) => (
  <div className="flex flex-col items-center justify-center p-8 text-center text-dark-300">
    <div className="text-4xl mb-4">{icon}</div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p>{description}</p>
  </div>
);