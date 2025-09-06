import { useQuery } from "@tanstack/react-query";
import { Play } from "lucide-react";

interface Short {
  id: string;
  title: string;
  views: string;
  likes: string;
  thumbnail: string;
  videoUrl?: string;
}

const ShortsGallery = () => {
  const { data: shorts, isLoading } = useQuery<Short[]>({
    queryKey: ['/api/shorts'],
  });

  if (isLoading) {
    return (
      <section className="py-20 bg-surface-200">
        <div className="container-speedom">
          <div className="text-center mb-16">
            <h2 className="font-space-grotesk font-bold text-4xl lg:text-5xl mb-6">
              Content That <span className="text-primary">Converts</span>
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              See how we transform brands into viral sensations across all major platforms
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="video-container bg-surface-100 animate-pulse rounded-2xl" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-surface-200">
      <div className="container-speedom">
        <div className="text-center mb-16">
          <h2 className="font-space-grotesk font-bold text-4xl lg:text-5xl mb-6">
            Content That <span className="text-primary">Converts</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            See how we transform brands into viral sensations across all major platforms
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {shorts?.map((short) => (
            <div key={short.id} className="video-container group cursor-pointer" data-testid={`video-${short.id}`}>
              <img 
                src={short.thumbnail}
                alt={`${short.title} - Vertical social media content`}
                className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Play className="w-12 h-12 text-primary" />
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="text-white font-medium text-sm">{short.title}</div>
                <div className="text-white/80 text-xs">{short.views} views • {short.likes} likes</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShortsGallery;
