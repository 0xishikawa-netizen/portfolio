/**
 * 実務で使った技術の一覧（言語に依存しない名前）。出典は職務経歴書の技術スキル欄。
 * main は最初に目立たせる主要技術、more はそのほか。案件の技術環境（projects.ts）はここと同じ表記を使う。
 */
export const TECHNOLOGIES = {
  frontend: {
    main: ['TypeScript', 'JavaScript', 'Vue.js 2 / 3', 'Thymeleaf', 'Alpine.js'],
    more: ['Vuetify', 'Tabulator.js', 'Axios', 'HTML / CSS', 'Bootstrap'],
  },
  backend: {
    main: ['Java', 'Spring / Spring Boot', 'MyBatis'],
    more: ['Spring MVC', 'JSF', 'Web API'],
  },
  database: {
    main: ['PostgreSQL', 'SQL', 'PL/pgSQL'],
    more: ['Oracle Database 12c', 'DB2'],
  },
  tools: {
    main: ['Git', 'JUnit', 'Claude Code'],
    more: ['GitBucket', 'Maven', 'Jenkins', 'Eclipse', 'A5:SQL Mk-2', 'Shell', 'TeraTerm'],
  },
  platform: {
    main: [],
    more: ['Windows Server', 'RHEL', 'Solaris', 'IBM WebSphere', 'HULFT', 'Hinemos', 'Zabbix'],
  },
} as const satisfies Record<string, { main: readonly string[]; more: readonly string[] }>
