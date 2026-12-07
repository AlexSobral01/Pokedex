export const IconsContainer = ({ 
    children, 
    title, 
    description 
    }: { 
        children: React.ReactNode; 
        title: string; 
        description: string 
    }) => {
  return (
    <div className="flex items-center p-4 w-64 gap-4 border rounded-xl border-green-500">
      {children}
        <div className="text-left">
            <h5 className="font-semibold text-green-500">{title}</h5>
            <p className="text-gray-600 text-sm">{description}</p>
        </div>
    </div>
  );
};
