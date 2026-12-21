pipeline {
    agent any
    stages {
        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }
        stage('Build Docker Image') {
            steps {
                bat 'docker build -t playwright-ts-tests1 .'
            }
        }
        stage('Run Playwright in Docker') {
            steps {
                script {
                    def testStatus = bat(
                        returnStatus: true,
                        script: 'docker run --name playwright-test-run playwright-ts-tests1'
                    )
                    // Copy reports even when tests fail
                    bat(
                        returnStatus: true,
                        script: 'docker cp playwright-test-run:/app/playwright-report playwright-report'
                    )
                    bat(
                        returnStatus: true,
                        script: 'docker cp playwright-test-run:/app/test-results test-results'
                    )
                    bat 'docker rm -f playwright-test-run1'
                    if (testStatus != 0) {
                        error('Playwright tests failed inside Docker')
                    }
                }
            }
        }
    }
    post {
        always {
            archiveArtifacts(
                artifacts: 'playwright-report/**,test-results/**',
                allowEmptyArchive: true
            )
            publishHTML(target: [
                reportName: 'Playwright HTML Report',
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: true
            ])
        }
    }
}
