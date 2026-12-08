import { Project } from "@shared/schema";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Music, Image as ImageIcon, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import ReactPlayer from "react-player";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProjectCardProps {
  project: Project;
  index: number;
  variant?: "default" | "feature";
  reverse?: boolean;
}

export function ProjectCard({ project, index, variant = "default", reverse = false }: ProjectCardProps) {
  const isFeature = variant === "feature";
  const [isHovered, setIsHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const galleryImages = project.gallery && project.gallery.length > 0 
    ? project.gallery 
    : [project.mediaUrl];

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video": return <Play className="w-4 h-4 fill-current" />;
      case "music": return <Music className="w-4 h-4" />;
      case "graphic": return <ImageIcon className="w-4 h-4" />;
      default: return <ExternalLink className="w-4 h-4" />;
    }
  };

  return (
    <Dialog onOpenChange={(open) => !open && setCurrentImageIndex(0)}>
      <DialogTrigger asChild>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          className={isFeature ? "group relative cursor-pointer" : "group relative cursor-pointer break-inside-avoid mb-8"}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className={`relative overflow-hidden rounded-xl border border-white/5 bg-[#1a1a1a] shadow-lg transition-all duration-500 hover:shadow-2xl hover:shadow-[#66ff00]/20 hover:-translate-y-2 hover:border-[#66ff00]/50 ${isFeature ? "md:grid md:grid-cols-5" : ""}`}>
            {/* Image/Thumbnail */}
            <div className={`relative aspect-[4/3] overflow-hidden bg-muted ${isFeature ? `md:col-span-3 ${reverse ? "md:order-2" : ""}` : ""}`}>
              {project.thumbnailUrl ? (
                <img
                  src={project.thumbnailUrl}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-muted/20">
                  {getTypeIcon(project.type)}
                </div>
              )}
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40" />
              
              {/* Floating Badge */}
              <div className="absolute top-4 right-4">
                <Badge variant="secondary" className="backdrop-blur-md bg-background/50 border-white/10 uppercase tracking-widest text-[10px]">
                  {project.type}
                </Badge>
              </div>

              {/* Icon Overlay on Hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="rounded-full bg-[#66ff00]/90 p-4 text-black shadow-lg backdrop-blur-sm transform scale-90 group-hover:scale-100 transition-transform">
                  {getTypeIcon(project.type)}
                </div>
              </div>
            </div>

            {/* Content Preview */}
            {isFeature ? (
              <div className={`p-6 md:p-10 md:col-span-2 flex flex-col justify-center ${reverse ? "md:order-1" : ""}`}>
                <h3 className="text-2xl md:text-3xl font-bold font-display tracking-tight group-hover:text-[#66ff00] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-4 text-sm md:text-base leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <p className="mt-6 text-[11px] tracking-widest uppercase text-[#66ff00]">
                  View {galleryImages.length} images
                </p>
              </div>
            ) : (
              <div className="p-5">
                <h3 className="text-xl font-bold font-display tracking-tight group-hover:text-[#66ff00] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                  {project.description}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </DialogTrigger>

      <DialogContent className="max-w-5xl bg-[#121212] border-white/10 p-0 overflow-hidden sm:rounded-2xl">
        <div className="flex flex-col">
          {/* Media Player / Gallery View */}
          <div className="w-full bg-black aspect-video md:aspect-[21/9] relative flex items-center justify-center group/modal overflow-hidden">
            {project.type === "video" || project.type === "music" ? (
              <ReactPlayer 
                src={project.mediaUrl} 
                width="100%" 
                height="100%" 
                controls
                playing={false}
                light={project.thumbnailUrl || undefined} // Use thumbnail as preview
              />
            ) : (
              <div className="w-full h-full relative overflow-hidden bg-black/50">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentImageIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full flex items-center justify-center p-4 md:p-8"
                  >
                    <img 
                      src={galleryImages[currentImageIndex]} 
                      alt={`${project.title} - Image ${currentImageIndex + 1}`} 
                      className="max-w-full max-h-full object-contain shadow-2xl"
                    />
                  </motion.div>
                </AnimatePresence>

                {galleryImages.length > 1 && (
                  <>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-[#66ff00] hover:text-black rounded-full text-white opacity-0 group-hover/modal:opacity-100 transition-opacity z-10 h-12 w-12"
                      onClick={prevImage}
                    >
                      <ChevronLeft className="w-8 h-8" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-[#66ff00] hover:text-black rounded-full text-white opacity-0 group-hover/modal:opacity-100 transition-opacity z-10 h-12 w-12"
                      onClick={nextImage}
                    >
                      <ChevronRight className="w-8 h-8" />
                    </Button>
                    
                    {/* Progress indicators */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-10">
                      {galleryImages.map((_, i) => (
                        <button 
                          key={i}
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentImageIndex(i);
                          }}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${i === currentImageIndex ? 'bg-[#66ff00] w-6' : 'bg-white/30 hover:bg-white/50'}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="p-6 md:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle className="text-2xl md:text-3xl font-bold font-display text-white">{project.title}</DialogTitle>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="outline" className="text-[#66ff00] border-[#66ff00]/20 bg-[#66ff00]/5 uppercase">
                    {project.type}
                  </Badge>
                  {project.featured && (
                    <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">
                      Featured
                    </Badge>
                  )}
                  {galleryImages.length > 1 && (
                    <Badge variant="secondary" className="bg-[#66ff00]/10 text-[#66ff00] border-[#66ff00]/20">
                      Gallery: {currentImageIndex + 1}/{galleryImages.length}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            
            <DialogDescription className="text-base md:text-lg leading-relaxed text-zinc-400">
              {project.description || ""}
            </DialogDescription>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
