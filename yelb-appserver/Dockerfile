FROM ruby:3.3
LABEL maintainer="massimo@it20.info"

WORKDIR /app

# Install PostgreSQL client libraries for pg gem native compilation
RUN apt-get update && apt-get install -y libpq-dev build-essential && rm -rf /var/lib/apt/lists/*

COPY *.rb ./
COPY Gemfile Gemfile
COPY modules modules

ENV LANG=en_us.UTF-8
ENV LC_ALL=C.UTF-8
ENV RACK_ENV=production

RUN gem install sinatra --no-document
RUN gem install rackup puma --no-document
RUN gem install redis --no-document
# Force native compilation of pg gem
RUN gem install pg --no-document --platform ruby
RUN gem install aws-sdk-dynamodb --no-document

WORKDIR /
ADD startup.sh startup.sh

# Lambda adapter
COPY --from=public.ecr.aws/awsguru/aws-lambda-adapter:0.9.1 /lambda-adapter /lambda-adapter

# Setup Lambda RIE + RIC
RUN curl -L -o /usr/bin/lambda_rie https://github.com/aws/aws-lambda-runtime-interface-emulator/releases/latest/download/aws-lambda-rie-x86_64
RUN chmod +x /usr/bin/lambda_rie
RUN gem install aws_lambda_ric --no-document

CMD ["./startup.sh"]
