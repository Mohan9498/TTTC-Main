import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Images, X, ChevronLeft, ChevronRight, Sparkles, Heart, Star, ExternalLink } from "lucide-react";
import { getAllCategories, getAllPhotos, getPhotosByCategorySlug, type GalleryCategory, type GalleryPhoto } from "@/services/modules/gallery.api";


const categoryColors: Record<string, string> = {
  Therapy: "bg-primary text-primary-foreground",
  Facilities: "bg-sky text-sky-foreground",
  Activities: "bg-accent text-accent-foreground",
  Support: "bg-lavender text-lavender-foreground",
  iqsharp: "bg-primary text-primary-foreground",
};

const getCategoryBadeClass = (slug?: string) => categoryColors[slug ?? ""] ?? "bg-card text-foreground border border-border";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [likedImages, setLikedImages] = useState<number[]>([]);
  const [categories, setCategories] = useState<GalleryCategory[]>([]);
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null)
  const cacheRef = useRef<Record<string, GalleryPhoto[]>>({});
  useEffect(()=>{
    (async () => {
      try {
        setLoading(true);
        setError(null);

        const cats = await getAllCategories();
        setCategories(cats);

        const all = await getAllPhotos();
        setPhotos(all);
        cacheRef.current["all"] = all;
      } catch (e) {
        console.error(e);
        setError("Failed to load gallery. please try again");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const categoryButtons = useMemo (() => {
    return [
      { label: "All", value: "all"},
      ...categories.map((c) => ({label:c.name, value:c.slug})),
    ]
  }, [categories]);  

  const handleCategoryClick = async (slug: string) => {
    setFilter(slug);
    setSelectedImage(null);

    const cached = cacheRef.current[slug];
    if (cached) {
      setPhotos(cached);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const data =
        slug === "all" ? await getAllPhotos() : await getPhotosByCategorySlug(slug);

      cacheRef.current[slug] = data; 
      setPhotos(data);
    } catch (e) {
      console.error(e);
      setError("Failed to load photos for this category.");
    } finally {
      setLoading(false);
    }
  };  


  const filteredImages = photos

  const handlePrev = () => {
    if (selectedImage !== null) {
      const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
      const prevIndex = currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1;
      setSelectedImage(filteredImages[prevIndex].id);
    }
  };

  const handleNext = () => {
    if (selectedImage !== null) {
      const currentIndex = filteredImages.findIndex(img => img.id === selectedImage);
      const nextIndex = currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0;
      setSelectedImage(filteredImages[nextIndex].id);
    }
  };

  const toggleLike = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedImages(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const selectedImageData = filteredImages.find((img) => img.id === selectedImage);

  return (
    <section id="gallery" className="py-10 md:py-24 bg-background relative overflow-hidden">
      {/* Background decorations */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 30, repeat: Infinity }}
        className="absolute top-20 right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [-20, 20, -20] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute bottom-20 left-20 w-60 h-60 bg-accent/10 rounded-full blur-3xl"
      />

      {/* Floating icons */}
      <motion.div
        animate={{ y: [-10, 10, -10], rotate: [-10, 10, -10] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-32 left-16 text-primary/30 hidden md:block"
      >
        <Images className="w-10 h-10" />
      </motion.div>
      <motion.div
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute bottom-40 right-16 text-accent/40 hidden md:block"
      >
        <Star className="w-8 h-8 fill-current" />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4"
          >
            <Images className="w-4 h-4" />
            Our Moments
          </motion.div>

          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Photo <span className="text-gradient">Gallery</span>
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            Explore our therapy center, activities, and the joyful moments we share with our children.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 md:mb-10"
        >
          {categoryButtons.map((c) => (
            <motion.button
              key={c.value}
              onClick={() => handleCategoryClick(c.value)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 md:px-5 py-2 rounded-full font-medium text-xs md:text-sm transition-all ${
                filter === c.value
                  ? "bg-primary text-primary-foreground shadow-colored"
                  : "bg-card text-muted-foreground hover:bg-secondary border border-border"
              }`}
            >
              {c.label}
            </motion.button>
          ))}
        </motion.div>

          {error && (
            <div className="mb-6 text-center text-sm text-destructive">
              {error}
            </div>
          )}

          {loading && (
            <div className="text-center text-muted-foreground mb-6">
              Loading photos...
            </div>
          )}


        {/* Gallery Grid - Masonry-like */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: index * 0.03 }}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedImage(image.id)}
                className={`cursor-pointer group relative ${
                  index % 5 === 0 ? "md:row-span-2" : ""
                }`}
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl md:rounded-3xl shadow-soft group-hover:shadow-float transition-all duration-500 h-full">
                  {/* Image */}
                  <img 
                    src={image.image_url} 
                    alt={image.title || image.category?.name || "Photo"}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Category badge */}
                  <div
                    className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${getCategoryBadeClass(
                      image.category?.slug
                    )} opacity-0 group-hover:opacity-100 transition-opacity`}
                  >
                    {image.category?.name}
                  </div>


                  {/* Like button */}
                  <motion.button
                    onClick={(e) => toggleLike(image.id, e)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                  >
                    <Heart 
                      className={`w-4 h-4 transition-colors ${
                        likedImages.includes(image.id) 
                          ? "text-destructive fill-destructive" 
                          : "text-muted-foreground"
                      }`} 
                    />
                  </motion.button>

                  {/* Content overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <h3 className="text-white font-heading font-bold text-sm md:text-base line-clamp-1">
                      {image.title || image.category?.name}
                    </h3>
                    <p className="text-white/80 text-xs mt-1 line-clamp-2 hidden md:block">
                      {image.description}
                    </p>
                  </div>

                  {/* View indicator */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <ExternalLink className="w-5 h-5 text-white" />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage !== null && selectedImageData && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-foreground/95 backdrop-blur-lg flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              {/* Close button */}
              <motion.button
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                whileHover={{ scale: 1.1, rotate: 90 }}
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center shadow-lg z-10"
              >
                <X className="w-5 h-5 md:w-6 md:h-6 text-foreground" />
              </motion.button>

              {/* Navigation */}
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.1 }}
                onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                className="absolute left-2 md:left-8 w-10 h-10 md:w-12 md:h-12 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors z-10"
              >
                <ChevronLeft className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </motion.button>

              <motion.button
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.1 }}
                onClick={(e) => { e.stopPropagation(); handleNext(); }}
                className="absolute right-2 md:right-8 w-10 h-10 md:w-12 md:h-12 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors z-10"
              >
                <ChevronRight className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </motion.button>

              {/* Main content */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-4xl w-full"
              >
                <div className="relative aspect-video md:aspect-[4/3] rounded-2xl md:rounded-3xl overflow-hidden shadow-float">
                  <img 
                    src={selectedImageData.image_url} 
                    alt={selectedImageData.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center mt-4 md:mt-6"
                >
                  <h3 className="text-white font-heading font-bold text-xl md:text-2xl mb-2">
                    {selectedImageData.title}
                  </h3>
                  <p className="text-white/70 mb-3 text-sm md:text-base max-w-lg mx-auto">
                    {selectedImageData.description}
                  </p>
                  <span className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-1 rounded-full text-sm">
                    <Sparkles className="w-4 h-4" />
                    {selectedImageData.category?.name}
                  </span>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Gallery;
