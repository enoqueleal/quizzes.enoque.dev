/*
 * Perguntas do AWS Quiz: os principais serviços da AWS.
 *
 * A resposta correta (`answer`, índice em `choices`) é definida uma única vez,
 * fora dos textos de idioma. As alternativas precisam estar na MESMA ordem em
 * `pt` e `en`. O quiz embaralha a ordem exibida a cada tentativa.
 * Sem preços nem cotas de serviço: mudam com o tempo.
 */
window.QUIZ_QUESTIONS = [
    {
        id: 'ec2',
        answer: 1,
        pt: {
            question: 'Qual serviço da AWS oferece servidores virtuais sob demanda, em que você escolhe o sistema operacional, a CPU e a memória?',
            choices: ['Amazon S3', 'Amazon EC2', 'AWS Lambda'],
            explanation: 'O Amazon EC2 (Elastic Compute Cloud) oferece máquinas virtuais, as instâncias, que você configura e gerencia como um servidor. O S3 armazena arquivos, e o Lambda executa funções sem que você gerencie servidores.'
        },
        en: {
            question: 'Which AWS service provides on-demand virtual servers where you choose the operating system, CPU and memory?',
            choices: ['Amazon S3', 'Amazon EC2', 'AWS Lambda'],
            explanation: 'Amazon EC2 (Elastic Compute Cloud) provides virtual machines, called instances, that you configure and manage like a server. S3 stores files, and Lambda runs functions without you managing servers.'
        }
    },
    {
        id: 's3',
        answer: 0,
        pt: {
            question: 'Você precisa guardar imagens, backups e logs, com alta durabilidade e acesso por HTTP, sem se preocupar com o tamanho do disco. Qual serviço usar?',
            choices: ['Amazon S3', 'Amazon EBS', 'Amazon RDS'],
            explanation: 'O Amazon S3 armazena objetos em buckets, cresce sem limite prático e foi projetado para 99,999999999% (11 noves) de durabilidade. O EBS é um disco ligado a uma instância EC2, e o RDS é um banco de dados relacional.'
        },
        en: {
            question: 'You need to store images, backups and logs with high durability and HTTP access, without worrying about disk size. Which service should you use?',
            choices: ['Amazon S3', 'Amazon EBS', 'Amazon RDS'],
            explanation: 'Amazon S3 stores objects in buckets, scales with no practical limit and is designed for 99.999999999% (11 nines) durability. EBS is a disk attached to an EC2 instance, and RDS is a relational database.'
        }
    },
    {
        id: 'lambda',
        answer: 2,
        pt: {
            question: 'Qual serviço executa o seu código em resposta a eventos, sem que você provisione ou gerencie servidores, cobrando só pelo tempo de execução?',
            choices: ['Amazon EC2', 'AWS Elastic Beanstalk', 'AWS Lambda'],
            explanation: 'O AWS Lambda é o serviço serverless de computação: você envia a função, e a AWS cuida da infraestrutura e da escala, cobrando por requisição e por tempo de execução. No EC2 você gerencia as instâncias. O Elastic Beanstalk automatiza o deploy, mas a aplicação continua rodando em instâncias EC2.'
        },
        en: {
            question: 'Which service runs your code in response to events, without you provisioning or managing servers, charging only for execution time?',
            choices: ['Amazon EC2', 'AWS Elastic Beanstalk', 'AWS Lambda'],
            explanation: 'AWS Lambda is the serverless compute service: you upload the function, and AWS handles the infrastructure and scaling, charging per request and execution time. With EC2 you manage the instances. Elastic Beanstalk automates deployment, but the application still runs on EC2 instances.'
        }
    },
    {
        id: 'rds',
        answer: 1,
        pt: {
            question: 'Qual serviço oferece bancos de dados relacionais gerenciados, como PostgreSQL e MySQL, cuidando de backups, atualizações e réplicas?',
            choices: ['Amazon DynamoDB', 'Amazon RDS', 'Amazon ElastiCache'],
            explanation: 'O Amazon RDS (Relational Database Service) gerencia bancos relacionais como PostgreSQL, MySQL, MariaDB, Oracle e SQL Server. O DynamoDB é um banco NoSQL de chave-valor e documentos, e o ElastiCache é um cache em memória (Redis, Valkey ou Memcached).'
        },
        en: {
            question: 'Which service provides managed relational databases, such as PostgreSQL and MySQL, taking care of backups, updates and replicas?',
            choices: ['Amazon DynamoDB', 'Amazon RDS', 'Amazon ElastiCache'],
            explanation: 'Amazon RDS (Relational Database Service) manages relational databases such as PostgreSQL, MySQL, MariaDB, Oracle and SQL Server. DynamoDB is a NoSQL key-value and document database, and ElastiCache is an in-memory cache (Redis, Valkey or Memcached).'
        }
    },
    {
        id: 'iam',
        answer: 0,
        pt: {
            question: 'Qual serviço controla quem pode acessar quais recursos da sua conta AWS, usando usuários, grupos, papéis e políticas?',
            choices: ['AWS IAM', 'Amazon VPC', 'Amazon CloudWatch'],
            explanation: 'O AWS IAM (Identity and Access Management) define identidades e permissões. Uma boa prática é conceder só o mínimo necessário (menor privilégio). A VPC isola a rede dos seus recursos, e o CloudWatch coleta métricas, logs e alarmes.'
        },
        en: {
            question: 'Which service controls who can access which resources in your AWS account, using users, groups, roles and policies?',
            choices: ['AWS IAM', 'Amazon VPC', 'Amazon CloudWatch'],
            explanation: 'AWS IAM (Identity and Access Management) defines identities and permissions. A good practice is to grant only what is needed (least privilege). A VPC isolates your resources\' network, and CloudWatch collects metrics, logs and alarms.'
        }
    }
];
