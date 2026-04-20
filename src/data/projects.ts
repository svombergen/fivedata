export interface Project {
  id: string;
  number: string;
  pipeline: string[];
  techBadges: string[];
  screenshots?: string[];
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: 'residual-mix',
    number: '01',
    pipeline: ['AIB / CSV data', 'Python ETL', 'GeoJSON', 'MapLibre GL', 'ECharts'],
    techBadges: ['MapLibre GL', 'ECharts', 'JavaScript', 'Python', 'GeoJSON'],
    screenshots: ['/thumbnails/resmix-worldmap.png', '/thumbnails/donut-chart.png'],
    liveUrl: 'https://residualmix.org/world-map/',
  },
  {
    id: 'oss-stack',
    number: '02',
    pipeline: ['Archive sources', 'Airflow', 'PostgreSQL', 'dbt', 'Elasticsearch', 'Web API'],
    techBadges: ['Apache Airflow', 'dbt', 'PostgreSQL', 'Elasticsearch', 'Docker', 'Python', 'SQL'],
    screenshots: ['/thumbnails/schatkamer.png'],
    liveUrl: 'https://www.beeldengeluid.nl/schatkamer',
  },
  {
    id: 'azure-dwh',
    number: '03',
    pipeline: ['Source systems', 'Azure Data Factory', 'Azure SQL Database', 'Azure Data Lake'],
    techBadges: ['Azure Data Factory', 'Azure SQL Database', 'Azure Data Lake', 'Azure DevOps', 'SQL', 'CI/CD'],
  },
  {
    id: 'churn-nlp',
    number: '04',
    pipeline: ['Raw data', 'Feature engineering', 'Azure Databricks', 'ML models', 'Predictions'],
    techBadges: ['Python', 'Azure Databricks', 'Azure SQL Server', 'SQL', 'NLP', 'MLflow', 'Graph networks'],
  },
];
