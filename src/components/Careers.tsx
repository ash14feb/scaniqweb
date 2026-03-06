import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, MapPin, ArrowRight, X, Mail, MessageCircle } from 'lucide-react';

const jobs = [
  {
    id: "ESE-001",
    title: "Embedded Systems Engineer",
    location: "Bangalore, India",
    type: "Full-time"
  },
  {
    id: "FSE-002",
    title: "Field Service Engineer",
    location: "Bangalore, India",
    type: "Full-time"
  },
  {
    id: "SE-003",
    title: "Sales Executive",
    location: "Remote / Hybrid",
    type: "Full-time"
  },
  {
    id: "SD-004",
    title: "Software Developer",
    location: "Bangalore, India",
    type: "Full-time"
  }
];

export default function Careers() {
  const [selectedJob, setSelectedJob] = useState<typeof jobs[0] | null>(null);

  return (
    <section id="careers" className="py-24 bg-[#0f0f1a]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">
              Join Our <span className="text-[#bc13fe]">Team</span>
            </h2>
            <p className="text-gray-400 max-w-xl">
              Be part of the revolution in arcade technology. We are always looking for talented individuals to join our mission.
            </p>
          </div>
          <button className="px-6 py-3 border border-[#bc13fe] text-[#bc13fe] hover:bg-[#bc13fe] hover:text-white transition-all rounded-full font-bold">
            View All Openings
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobs.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-6 rounded-xl bg-[#1a1a2e] border border-white/5 hover:border-[#bc13fe]/30 transition-all group flex justify-between items-center cursor-pointer"
              onClick={() => setSelectedJob(job)}
            >
              <div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#bc13fe] transition-colors">
                  {job.title}
                </h3>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" /> {job.type}
                  </span>
                </div>
              </div>
              <button className="p-3 rounded-full bg-white/5 text-white group-hover:bg-[#bc13fe] group-hover:text-white transition-all">
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Application Modal */}
      <AnimatePresence>
        {selectedJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-[#1a1a2e] border border-white/10 rounded-2xl max-w-md w-full p-8 relative shadow-2xl"
            >
              <button 
                onClick={() => setSelectedJob(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-2xl font-bold mb-2 font-display text-white">
                Apply for {selectedJob.title}
              </h3>
              <p className="text-gray-400 mb-6 text-sm">
                Job Code: <span className="text-[#00f3ff] font-mono">{selectedJob.id}</span>
              </p>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-start gap-3 mb-2">
                    <Mail className="w-5 h-5 text-[#bc13fe] mt-1" />
                    <div>
                      <p className="text-sm font-bold text-white">Email Application</p>
                      <p className="text-sm text-gray-400 mt-1">
                        Share your resume to <a href={`mailto:careers@scanexcardless.com?subject=Application for ${selectedJob.title} (${selectedJob.id})`} className="text-[#00f3ff] hover:underline">careers@scanexcardless.com</a> with Job Code <strong>{selectedJob.id}</strong> in the subject line.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-start gap-3 mb-2">
                    <MessageCircle className="w-5 h-5 text-[#00f3ff] mt-1" />
                    <div>
                      <p className="text-sm font-bold text-white">WhatsApp Application</p>
                      <p className="text-sm text-gray-400 mt-1">
                        You can also contact us directly via WhatsApp for quick queries.
                      </p>
                      <button 
                        onClick={() => window.open(`https://wa.me/919986439557?text=Hi, I am interested in the ${selectedJob.title} position (Job Code: ${selectedJob.id}).`, '_blank')}
                        className="mt-3 px-4 py-2 bg-[#25D366] text-black font-bold rounded-lg text-sm hover:bg-[#25D366]/90 transition-colors flex items-center gap-2"
                      >
                        Chat on WhatsApp
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
