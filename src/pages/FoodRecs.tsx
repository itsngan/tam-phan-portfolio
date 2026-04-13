import { motion } from "framer-motion";
import PageLayout from "@/components/PageLayout";
import { MapPin, Star, ExternalLink } from "lucide-react";

const restaurants = [
  { id: 1, name: "Golden Dragon", cuisine: "Chinese", rating: 5, review: "Best dim sum in the city! The har gow is perfection.", mapLink: "#" },
  { id: 2, name: "Sakura Sushi", cuisine: "Japanese", rating: 4, review: "Fresh sashimi and great atmosphere. Try the omakase!", mapLink: "#" },
  { id: 3, name: "Bella Italia", cuisine: "Italian", rating: 5, review: "Homemade pasta that melts in your mouth. The tiramisu is a must.", mapLink: "#" },
  { id: 4, name: "Pho Corner", cuisine: "Vietnamese", rating: 4, review: "Authentic flavours and generous portions. Perfect for a cold day.", mapLink: "#" },
  { id: 5, name: "The Brunch Spot", cuisine: "Café", rating: 5, review: "Best avocado toast and matcha lattes. Weekend essential!", mapLink: "#" },
  { id: 6, name: "Taco Fiesta", cuisine: "Mexican", rating: 4, review: "Incredible birria tacos. The salsa verde is life-changing.", mapLink: "#" },
];

const FoodRecs = () => (
  <PageLayout title="Food Recommendations" subtitle="Places I love">
    <div className="space-y-10">
      {/* Embedded Map */}
      <section>
        <h2 className="font-display text-2xl font-semibold text-foreground mb-4">📍 My Food Map</h2>
        <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
          <iframe
            title="Food Recommendations Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.9537353153167!3d-37.81627917975195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf0727459a0439db4!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2s!4v1680000000000"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
          />
        </div>
        <p className="text-sm text-muted-foreground mt-2 font-body">
          Replace this with your own Google My Maps embed to show your pinned spots!
        </p>
      </section>

      {/* Restaurant list */}
      <section>
        <h2 className="font-display text-2xl font-semibold text-foreground mb-6">My Picks</h2>
        <div className="space-y-4">
          {restaurants.map((place, i) => (
            <motion.div
              key={place.id}
              className="bg-card border border-border rounded-2xl p-6 flex gap-4 items-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ borderColor: "hsl(var(--primary) / 0.4)" }}
            >
              <div className="w-10 h-10 rounded-xl gradient-sage flex items-center justify-center shrink-0 mt-1">
                <MapPin className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-display text-lg font-semibold text-foreground">{place.name}</h3>
                  <span className="text-xs px-2 py-0.5 bg-accent rounded-full text-accent-foreground">{place.cuisine}</span>
                </div>
                <div className="flex gap-0.5 mt-1">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className={`w-3.5 h-3.5 ${j < place.rating ? "fill-sage-DEFAULT text-sage-DEFAULT" : "text-border"}`} />
                  ))}
                </div>
                <p className="mt-2 text-sm text-foreground/80 font-body">{place.review}</p>
              </div>
              <a
                href={place.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-accent transition-colors shrink-0"
              >
                <ExternalLink className="w-4 h-4 text-muted-foreground" />
              </a>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  </PageLayout>
);

export default FoodRecs;
