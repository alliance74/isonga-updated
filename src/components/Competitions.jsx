// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// const Competitions = () => {
//   const navigate = useNavigate();

//   // Sample competition data - replace with your actual data source
//   const competitionCards = [
//     {
//       id: 1,
//       title: 'National Basketball Championship',
//       description: 'Annual national basketball championship featuring top teams from across the country. This prestigious event showcases the best basketball talent in the nation.',
//       program: 'Basketball',
//       date: 'June 15-30, 2025',
//       image: '/images/basketball-competition.jpg',
//     },
//     {
//       id: 2,
//       title: 'Youth Football Tournament',
//       description: 'Youth football tournament for players under 18. A great opportunity for young talents to showcase their skills and compete at a high level.',
//       program: 'Football',
//       date: 'July 5-20, 2025',
//       image: '/images/football-competition.jpg',
//     },
//     {
//       id: 3,
//       title: 'Regional Athletics Meet',
//       description: 'Regional athletics competition featuring track and field events. Athletes from different regions will compete for top honors and qualification to national events.',
//       program: 'Athletics',
//       date: 'August 10-15, 2025',
//       image: '/images/athletics-competition.jpg',
//     },
//   ];

//   const upcomingCompetitions = [
//     { id: 1, title: 'Swimming Championship', date: 'Oct 28, 2025', location: 'Kigali Arena' },
//     { id: 2, title: 'Volleyball League', date: 'Nov 5, 2025', location: 'Amahoro Stadium' },
//     { id: 3, title: 'Tennis Open', date: 'Nov 15, 2025', location: 'Kigali Tennis Club' },
//   ];

//   const handleViewAll = () => {
//     navigate('/trending?filter=Competitions');
//   };

//   return (
//     <section className="py-16 px-4 md:px-8 bg-gray-50">
//       <div className="max-w-7xl mx-auto">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl font-bold text-gray-900 mb-3">Upcoming Competitions</h2>
//           <div className="w-20 h-1 bg-blue-500 mx-auto mb-4"></div>
//           <p className="text-gray-600 text-lg max-w-2xl mx-auto">Stay updated with our latest sports events and competitions</p>
//         </div>

//         <div className="max-w-5xl mx-auto">
//           <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
//             <div className="space-y-4">
//               {upcomingCompetitions.map((competition, index) => (
//                 <React.Fragment key={competition.id}>
//                   <div className="flex items-start space-x-5 group hover:bg-blue-50/50 p-4 -mx-4 rounded-lg transition-all duration-200">
//                     <div className="flex-shrink-0 w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mt-1 border-2 border-blue-100">
//                       <span className="text-blue-600 font-semibold text-lg">{competition.id}</span>
//                     </div>
//                     <div className="flex-1 min-w-0">
//                       <h4 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
//                         {competition.title}
//                       </h4>
//                       <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-600">
//                         <span className="flex items-center">
//                           <svg className="w-4 h-4 mr-2 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                           </svg>
//                           <span className="whitespace-nowrap">{competition.date}</span>
//                         </span>
//                         <span className="flex items-center">
//                           <svg className="w-4 h-4 mr-2 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
//                           </svg>
//                           <span className="truncate">{competition.location}</span>
//                         </span>
//                       </div>
//                     </div>
//                     <button 
//                       className="text-blue-600 hover:text-blue-800 font-medium text-sm px-4 py-2 -mr-2 rounded-md hover:bg-blue-100/50 transition-colors duration-200 flex items-center"
//                       onClick={() => navigate(`/competitions/${competition.id}`)}
//                     >
//                       <span>Details</span>
//                       <svg className="w-4 h-4 ml-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                       </svg>
//                     </button>
//                   </div>
//                   {index < upcomingCompetitions.length - 1 && (
//                     <div className="h-px bg-gray-100 my-2"></div>
//                   )}
//                 </React.Fragment>
//               ))}
//             </div>
            
//             <div className="mt-12 text-center">
//               <button 
//                 onClick={handleViewAll}
//                 className="group inline-flex items-center justify-center px-8 py-2.5 text-base font-semibold text-blue-600 border-2 border-blue-600 bg-white hover:bg-blue-50 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//               >
//                 <span>View All</span>
//                 <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                 </svg>
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Competitions;
