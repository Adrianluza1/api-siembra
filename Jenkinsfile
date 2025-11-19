pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git 'https://github.com/tuusuario/api-siembra.git'
            }
        }

        stage('Instalar dependencias') {
            steps {
                sh 'npm install'
            }
        }

        stage('Construir imagen Docker') {
            steps {
                sh 'docker build -t api-siembra:latest .'
            }
        }

        stage('Desplegar API') {
            steps {
                sh '''
                  docker stop api-siembra || true
                  docker rm api-siembra || true
                  docker run -d --name api-siembra -p 3000:3000 api-siembra:latest
                '''
            }
        }
    }
}
