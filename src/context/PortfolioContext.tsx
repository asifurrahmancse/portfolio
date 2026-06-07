'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { api, Profile, Skill, Project, WorkExperience, Education, BankingExpertise, Statistic } from '@/utils/api';

interface PortfolioContextType {
  profile: Profile | null;
  skills: Skill[];
  projects: Project[];
  experience: WorkExperience[];
  education: Education[];
  expertise: BankingExpertise[];
  statistics: Statistic[];
  loading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [experience, setExperience] = useState<WorkExperience[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  const [expertise, setExpertise] = useState<BankingExpertise[]>([]);
  const [statistics, setStatistics] = useState<Statistic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [
        profileData,
        skillsData,
        projectsData,
        experienceData,
        educationData,
        expertiseData,
        statisticsData
      ] = await Promise.all([
        api.getProfile().catch(err => {
          console.error('Failed to fetch profile', err);
          return null;
        }),
        api.getSkills().catch(err => {
          console.error('Failed to fetch skills', err);
          return [];
        }),
        api.getProjects().catch(err => {
          console.error('Failed to fetch projects', err);
          return [];
        }),
        api.getExperience().catch(err => {
          console.error('Failed to fetch experience', err);
          return [];
        }),
        api.getEducation().catch(err => {
          console.error('Failed to fetch education', err);
          return [];
        }),
        api.getExpertise().catch(err => {
          console.error('Failed to fetch expertise', err);
          return [];
        }),
        api.getStatistics().catch(err => {
          console.error('Failed to fetch statistics', err);
          return [];
        }),
      ]);

      setProfile(profileData);
      setSkills(skillsData);
      setProjects(projectsData);
      setExperience(experienceData);
      setEducation(educationData);
      setExpertise(expertiseData);
      setStatistics(statisticsData);
    } catch (err: any) {
      console.error('Portfolio context load error:', err);
      setError(err.message || 'Failed to load portfolio content.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        profile,
        skills,
        projects,
        experience,
        education,
        expertise,
        statistics,
        loading,
        error,
        refreshData: fetchData,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (context === undefined) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
