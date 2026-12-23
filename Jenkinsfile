
pipeline {

    agent any

    options {
        timestamps()
        disableConcurrentBuilds()

        buildDiscarder(
            logRotator(numToKeepStr: '10')
        )
    }

    triggers {
        pollSCM('H/2 * * * *')
    }

    environment {
        PROJECT_NAME = 'Amazon-Clone'
        DEPLOY_DIR = '/var/www/amazon-clone'
    }

    stages {

        stage('1. Git Checkout') {
            steps {
                echo 'Downloading Amazon Clone from GitHub'

                checkout scm
            }
        }

        stage('2. Build') {
            steps {
                echo 'Building Amazon Clone website'

                sh '''
                    chmod +x scripts/build.sh
                    bash scripts/build.sh
                '''
            }
        }

        stage('3. Automated Testing') {
            steps {
                echo 'Running automated tests'

                sh '''
                    python3 -m unittest discover \
                    -s tests -v
                '''
            }
        }

        stage('4. Code Quality') {
            steps {
                echo 'Checking website source code'

                sh '''
                    test -s index.html
                    test -s assets/css/style.css
                    test -s assets/js/script.js

                    grep -q "Amazon Clone" index.html
                    grep -q "function addToCart" assets/js/script.js
                    grep -q "function searchProducts" assets/js/script.js
                '''
            }
        }

        stage('5. Package') {
            steps {
                echo 'Creating application package'

                sh '''
                    tar -czf amazon-clone.tar.gz dist/
                '''
            }
        }

        stage('6. Archive Artifacts') {
            steps {
                archiveArtifacts(
                    artifacts: 'amazon-clone.tar.gz',
                    fingerprint: true
                )
            }
        }

        stage('7. Deployment') {
            steps {
                echo 'Deploying Amazon Clone'

                sh '''
                    cp -r dist/. "$DEPLOY_DIR/"
                '''
            }
        }

        stage('8. Deployment Verification') {
            steps {
                echo 'Verifying deployed application'

                sh '''
                    test -f "$DEPLOY_DIR/index.html"
                    test -f "$DEPLOY_DIR/assets/css/style.css"
                    test -f "$DEPLOY_DIR/assets/js/script.js"
                '''
            }
        }
    }

    post {

        success {
            echo 'Amazon Clone CI/CD SUCCESS!'
            echo 'Website deployment completed.'
        }

        failure {
            echo 'Amazon Clone CI/CD FAILED!'
            echo 'Check Jenkins Console Output.'
        }

        always {
            echo 'Pipeline execution finished.'
        }
    }
}
