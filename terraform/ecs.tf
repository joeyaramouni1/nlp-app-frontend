resource "aws_ecs_cluster" "nlp_cluster_fe" {
  name = "app_nlp_cluster_fe"
}

resource "aws_ecs_service" "nlp_service_fe" {
  name = "app_nlp_service_fe"
  cluster                = aws_ecs_cluster.nlp_cluster_fe.arn
  launch_type            = "FARGATE"
  enable_execute_command = true

  deployment_maximum_percent         = 200
  deployment_minimum_healthy_percent = 100
  desired_count                      = 1
  task_definition                    = aws_ecs_task_definition.nlp_td_fe.arn

  network_configuration {
    assign_public_ip = true
    security_groups  = [aws_security_group.sg.id]
    subnets          = [aws_subnet.sn1.id]
  }
}

resource "aws_ecs_task_definition" "nlp_td_fe" {
  container_definitions = jsonencode([
    {
      name         = "app_nlp_fe"
      image        = "473233792149.dkr.ecr.us-east-1.amazonaws.com/app_nlp_repo_fe"
      cpu          = 256
      memory       = 512
      essential    = true
      portMappings = [
        {
          containerPort = 80
          hostPort      = 80
        }
      ]
    }
  ])
  family                   = "app_nlp_fe"
  requires_compatibilities = ["FARGATE"]

  cpu                = "256"
  memory             = "512"
  network_mode       = "awsvpc"
  task_role_arn      = "arn:aws:iam::473233792149:role/ecsTaskExecutionRole"
  execution_role_arn = "arn:aws:iam::473233792149:role/ecsTaskExecutionRole"
}