'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { blogs as staticBlogs, Blog } from '@/data/blogs';
import { SectionTitle } from '@/components/common/SectionTitle';
import { Calendar, Clock, Tag, X, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { api } from '@/utils/api';

export default function BlogPage() {
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [blogsList, setBlogsList] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getBlogs()
      .then(data => {
        if (data && data.length > 0) {
          setBlogsList(data);
        } else {
          setBlogsList(staticBlogs);
        }
      })
      .catch(err => {
        console.error('Failed to load dynamic blogs:', err);
        setBlogsList(staticBlogs);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Basic renderer to convert our content text (with markdown headings, bullet points) into structured HTML paragraphs
  const renderContent = (content: string) => {
    return content.split('\n\n').map((block, idx) => {
      if (block.startsWith('## ')) {
        return (
          <h3 key={idx} className="font-heading text-xl md:text-2xl font-bold text-foreground mt-8 mb-4">
            {block.replace('## ', '')}
          </h3>
        );
      }
      if (block.startsWith('### ')) {
        return (
          <h4 key={idx} className="font-heading text-lg md:text-xl font-bold text-foreground mt-6 mb-3">
            {block.replace('### ', '')}
          </h4>
        );
      }
      if (block.startsWith('- ') || block.startsWith('* ')) {
        const items = block.split('\n');
        return (
          <ul key={idx} className="list-disc pl-5 my-4 flex flex-col gap-2 font-sans text-sm md:text-base text-text-muted leading-relaxed">
            {items.map((item, subIdx) => (
              <li key={subIdx}>{item.replace(/^[-*]\s+/, '')}</li>
            ))}
          </ul>
        );
      }
      return (
        <p key={idx} className="font-sans text-sm md:text-base text-text-muted leading-relaxed mb-4">
          {block}
        </p>
      );
    });
  };

  return (
    <div className="min-h-screen pt-32 pb-20 relative overflow-hidden bg-background">
      {/* Background glow blobs */}
      <div className="bg-glow top-1/3 right-1/4 opacity-30" />

      <div className="container mx-auto px-6 relative z-10">
        <SectionTitle 
          title="Technical Blog" 
          subtitle="Articles, design notes, and security post-mortems from the engineering frontline."
        />

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {blogsList.map((blog) => (
            <motion.article
              key={blog.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedBlog(blog)}
              className="glass p-6 rounded-3xl border border-card-border flex flex-col justify-between h-full cursor-pointer shadow-sm group hover:border-accent/40"
            >
              <div className="flex flex-col gap-4">
                {/* Meta details */}
                <div className="flex justify-between items-center text-xs font-bold text-accent uppercase tracking-wider">
                  <span className="flex items-center gap-1.5 bg-accent/10 px-3 py-1 rounded-full">
                    <Tag size={12} />
                    {blog.category}
                  </span>
                  <span className="text-text-muted flex items-center gap-1">
                    <Clock size={12} />
                    {blog.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-heading text-lg font-bold text-foreground group-hover:text-accent transition-colors leading-snug">
                  {blog.title}
                </h3>

                {/* Excerpt */}
                <p className="font-sans text-xs sm:text-sm text-text-muted leading-relaxed line-clamp-4">
                  {blog.excerpt}
                </p>
              </div>

              {/* Date & Read button */}
              <div className="flex items-center justify-between border-t border-card-border/50 pt-4 mt-6">
                <span className="font-sans text-xs font-semibold text-text-muted flex items-center gap-1">
                  <Calendar size={12} />
                  {formatDate(blog.createdAt)}
                </span>
                <span className="font-sans text-xs font-bold text-accent group-hover:underline">
                  Read Article &rarr;
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Full Page overlay for active reading */}
      <AnimatePresence>
        {selectedBlog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background overflow-y-auto pt-24 pb-12"
          >
            <div className="container mx-auto px-6 max-w-3xl">
              {/* Back Button */}
              <button
                onClick={() => setSelectedBlog(null)}
                className="mb-8 flex items-center gap-2 font-sans text-xs sm:text-sm font-bold text-accent hover:underline cursor-pointer"
              >
                <ArrowLeft size={16} />
                Back to Blog
              </button>

              {/* Header metadata */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-text-muted uppercase tracking-wider mb-4">
                <span className="flex items-center gap-1 bg-accent/10 text-accent px-3 py-1 rounded-full">
                  <Tag size={12} />
                  {selectedBlog.category}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={12} />
                  {formatDate(selectedBlog.createdAt)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {selectedBlog.readTime}
                </span>
              </div>

              {/* Title */}
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-8">
                {selectedBlog.title}
              </h1>

              {/* Divider */}
              <div className="h-0.5 w-full bg-card-border/50 mb-8" />

              {/* Rendered content */}
              <article className="prose dark:prose-invert max-w-none">
                {renderContent(selectedBlog.content)}
              </article>

              {/* Close Bottom Button */}
              <div className="mt-12 pt-6 border-t border-card-border flex justify-end">
                <Button variant="glass" onClick={() => setSelectedBlog(null)}>
                  Close Article
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
