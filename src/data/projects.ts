export interface Project {
  id: string;
  number: string;
  pipeline: string[];
  techBadges: string[];
}

export const projects: Project[] = [
  {
    id: 'azure-dwh',
    number: '01',
    pipeline: ['Source systems', 'Azure Data Factory', 'Azure SQL Database', 'Azure Data Lake'],
    techBadges: ['Azure Data Factory', 'Azure SQL Database', 'Azure Data Lake', 'Azure DevOps', 'CI/CD'],
  },
  {
    id: 'churn-nlp',
    number: '02',
    pipeline: ['Raw data', 'Feature engineering', 'scikit-learn / NLP models', 'Predictions'],
    techBadges: ['Python', 'scikit-learn', 'NLP', 'SQL', 'Graph networks'],
  },
  {
    id: 'oss-stack',
    number: '03',
    pipeline: ['Archive sources', 'Airflow', 'PostgreSQL', 'dbt', 'Elasticsearch', 'Web API'],
    techBadges: ['Apache Airflow', 'dbt', 'PostgreSQL', 'Elasticsearch', 'Docker', 'Python'],
  },
];
