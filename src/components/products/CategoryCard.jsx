import React from 'react';
import { Laptop, Shirt, Home, Heart, Activity, Watch } from 'lucide-react';

const iconMap = {
  laptop: Laptop,
  shirt: Shirt,
  home: Home,
  'home-heart': Heart,
  activity: Activity,
  watch: Watch,
};

const CategoryCard = ({ category, onClick }) => {
  const IconComponent = iconMap[category.icon] || Home;

  return (
    <div 
      onClick={onClick} 
      className="category-card flex flex-col items-center justify-center text-center gap-3 cursor-pointer group"
    >
      <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center group-hover:bg-sky-300/20 transition-colors">
        <IconComponent className="w-6 h-6 text-gray-700 group-hover:text-sky-500 transition-colors" />
      </div>
      <div>
        <h3 className="font-bold text-gray-900">{category.name}</h3>
        <p className="text-xs text-gray-500">{category.count} items</p>
      </div>
    </div>
  );
};

export default CategoryCard;