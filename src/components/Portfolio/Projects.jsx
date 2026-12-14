import { useState, useEffect } from 'react';
import { ExternalLink, ChevronLeft, ChevronRight, BookOpen, X, CheckCircle2 } from 'lucide-react';

const Projects = ({ projects }) => {
  const [filter, setFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const projectsPerPage = 8;

  // Reset to page 1 when filter changes. Must run before the early return
  // below so hooks are called in the same order on every render.
  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  if (!projects || projects.length === 0) return null;

  // Helper function to detect mobile subcategory
  const getMobileSubcategory = (project) => {
    if (project.category !== 'mobile') return project.category;
    
    const techString = project.technologies?.join(' ').toLowerCase() || '';
    const title = project.title.toLowerCase();
    const description = project.description.toLowerCase();
    const combined = `${techString} ${title} ${description}`;
    
    if (combined.includes('flutter') || combined.includes('dart')) return 'flutter';
    if (combined.includes('react native') || combined.includes('react-native')) return 'react-native';
    if (combined.includes('swift') || combined.includes('ios') || combined.includes('swiftui')) return 'ios';
    if (combined.includes('kotlin') || combined.includes('android') && !combined.includes('react native')) return 'android';
    
    return 'mobile'; // fallback
  };

  // Add subcategory to each project
  const projectsWithSubcategory = projects.map(project => ({
    ...project,
    subcategory: getMobileSubcategory(project)
  }));

  // Define category order and labels
  const categoryConfig = {
    'all': 'All',
    'android': 'Android',
    'ios': 'iOS',
    'flutter': 'Flutter',
    'react-native': 'React Native',
    'web': 'Web',
    'cross-platform': 'Cross-platform'
  };

  // Get unique categories from projects
  const uniqueCategories = ['all', ...new Set(projectsWithSubcategory.map((p) => p.subcategory))];
  
  // Sort categories based on our preferred order
  const categories = uniqueCategories.sort((a, b) => {
    const order = Object.keys(categoryConfig);
    return order.indexOf(a) - order.indexOf(b);
  });

  const filteredProjects = filter === 'all' 
    ? projectsWithSubcategory 
    : projectsWithSubcategory.filter((p) => p.subcategory === filter);

  // Calculate pagination
  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);
  const startIndex = (currentPage - 1) * projectsPerPage;
  const endIndex = startIndex + projectsPerPage;
  const currentProjects = filteredProjects.slice(startIndex, endIndex);

  // Pagination handlers
  const goToPage = (page) => {
    setCurrentPage(page);
    // Smooth scroll to projects section
    const projectsSection = document.getElementById('projects-section');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;
    
    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  const featuredCaseStudies = projects.filter((p) => p.caseStudy);

  return (
    <section id="projects-section" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">Projects</h2>

        {/* Featured Case Studies */}
        {featuredCaseStudies.length > 0 && (
          <div className="max-w-5xl mx-auto mb-12 space-y-6">
            {featuredCaseStudies.map((project) => (
              <div
                key={`case-study-${project.id}`}
                className="bg-white rounded-2xl border border-primary-100 shadow-sm p-6 md:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide bg-primary-50 text-primary-700 px-3 py-1 rounded-full">
                    <BookOpen className="w-3.5 h-3.5" />
                    {project.caseStudy.badge || 'Case Study'}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies?.slice(0, 5).map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-1">{project.title}</h3>
                {project.caseStudy.role && (
                  <p className="text-sm font-medium text-primary-700 mb-3">{project.caseStudy.role}</p>
                )}
                <p className="text-gray-700 mb-4">{project.caseStudy.summary}</p>

                {project.caseStudy.scope?.length > 0 && (
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-5">
                    {project.caseStudy.scope.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {project.caseStudy.screenshots?.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-5">
                    {project.caseStudy.screenshots.map((src, idx) => (
                      <div
                        key={src}
                        className="aspect-[9/16] rounded-xl overflow-hidden bg-gray-100 border border-gray-200 shadow-xs"
                      >
                        <img
                          src={src}
                          alt={`${project.title} screenshot ${idx + 1}`}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {project.caseStudy.storeLinks?.length > 0 && (
                  <div className="flex flex-wrap gap-3">
                    {project.caseStudy.storeLinks.map((store) => (
                      <a
                        key={store.url}
                        href={store.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 text-sm font-medium transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        {store.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === category
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {categoryConfig[category] || category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Projects Count */}
        <div className="text-center mb-6">
          <p className="text-gray-600">
            Showing {startIndex + 1}-{Math.min(endIndex, filteredProjects.length)} of {filteredProjects.length} projects
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-8">
          {currentProjects.map((project) => (
            <div
              key={project.id}
              className="card hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Project Image */}
              <div className="w-full h-48 bg-gray-200 rounded-lg mb-4 overflow-hidden">
                <img
                  src={project.image || '/project-placeholder.png'}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = 'https://placehold.co/400x300/0ea5e9/ffffff?text=' + project.title;
                  }}
                />
              </div>

              {/* Project Info */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="text-xl font-bold">{project.title}</h3>
                {project.caseStudy && (
                  <span className="shrink-0 text-xs font-medium bg-primary-100 text-primary-700 px-2 py-0.5 rounded">
                    Case Study
                  </span>
                )}
              </div>
              <p className="text-gray-600 text-sm mb-4 flex-1 line-clamp-3">{project.description}</p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies?.slice(0, 2).map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies?.length > 2 && (
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    +{project.technologies.length - 2} more
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 mt-auto">
                {project.caseStudy && (
                  <button
                    type="button"
                    onClick={() => setSelectedCaseStudy(project)}
                    className="inline-flex items-center gap-1.5 text-primary-700 hover:text-primary-800 font-semibold text-sm"
                  >
                    <BookOpen className="w-4 h-4" />
                    Read Case Study
                  </button>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium text-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View Project
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex flex-col items-center gap-4">
            {/* Navigation Buttons */}
            <div className="flex items-center gap-2">
              {/* Previous Button */}
              <button
                onClick={prevPage}
                disabled={currentPage === 1}
                className={`p-2 rounded-lg transition-all ${
                  currentPage === 1
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-white text-gray-700 hover:bg-primary-50 hover:text-primary-600 shadow-sm'
                }`}
                aria-label="Previous page"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Page Numbers */}
              <div className="flex items-center gap-1">
                {getPageNumbers().map((page, idx) => (
                  page === '...' ? (
                    <span key={`ellipsis-${idx}`} className="px-3 py-2 text-gray-400">
                      ...
                    </span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => goToPage(page)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        currentPage === page
                          ? 'bg-primary-600 text-white shadow-md'
                          : 'bg-white text-gray-700 hover:bg-primary-50 hover:text-primary-600'
                      }`}
                    >
                      {page}
                    </button>
                  )
                ))}
              </div>

              {/* Next Button */}
              <button
                onClick={nextPage}
                disabled={currentPage === totalPages}
                className={`p-2 rounded-lg transition-all ${
                  currentPage === totalPages
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-white text-gray-700 hover:bg-primary-50 hover:text-primary-600 shadow-sm'
                }`}
                aria-label="Next page"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Page Info */}
            <p className="text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </p>
          </div>
        )}
      </div>

      {/* Case Study Modal */}
      {selectedCaseStudy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 shadow-xl">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="inline-block text-xs font-semibold uppercase tracking-wide bg-primary-50 text-primary-700 px-2.5 py-1 rounded-full mb-2">
                  {selectedCaseStudy.caseStudy.badge || 'Case Study'}
                </span>
                <h3 id="case-study-modal-title" className="text-2xl font-bold text-gray-900">
                  {selectedCaseStudy.title}
                </h3>
                {selectedCaseStudy.caseStudy.role && (
                  <p className="text-sm font-medium text-primary-700 mt-1">
                    {selectedCaseStudy.caseStudy.role}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedCaseStudy(null)}
                aria-label="Close case study"
                className="p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-gray-700 mb-5">{selectedCaseStudy.caseStudy.summary}</p>

            {selectedCaseStudy.caseStudy.scope?.length > 0 && (
              <div className="mb-5">
                <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-2">
                  End-to-End Scope
                </h4>
                <ul className="space-y-2">
                  {selectedCaseStudy.caseStudy.scope.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selectedCaseStudy.technologies?.length > 0 && (
              <div className="mb-5">
                <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-2">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCaseStudy.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-primary-50 text-primary-700 px-2.5 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {selectedCaseStudy.caseStudy.screenshots?.length > 0 && (
              <div className="mb-5">
                <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-2">
                  App Screenshots
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {selectedCaseStudy.caseStudy.screenshots.map((src, idx) => (
                    <div
                      key={src}
                      className="aspect-[9/16] rounded-lg overflow-hidden bg-gray-100 border border-gray-200"
                    >
                      <img
                        src={src}
                        alt={`${selectedCaseStudy.title} screenshot ${idx + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedCaseStudy.caseStudy.screenshotNote && (
              <p className="text-xs text-gray-500 mb-5">{selectedCaseStudy.caseStudy.screenshotNote}</p>
            )}

            {selectedCaseStudy.caseStudy.storeLinks?.length > 0 && (
              <div className="flex flex-wrap gap-3 pt-4 border-t">
                {selectedCaseStudy.caseStudy.storeLinks.map((store) => (
                  <a
                    key={store.url}
                    href={store.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 text-sm font-medium transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {store.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
