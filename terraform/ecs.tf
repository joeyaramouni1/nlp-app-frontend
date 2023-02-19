resource "aws_ecs_cluster" "nlp_cluster_fe" {
  name = "app-nlp-cluster-fe"
}

resource "aws_ecs_service" "nlp_service_fe" {
  name = "app-nlp-service-fe"
  cluster                = aws_ecs_cluster.nlp_cluster_fe.arn
  launch_type            = "FARGATE"
  enable_execute_command = true

  deployment_maximum_percent         = 200
  deployment_minimum_healthy_percent = 100
  desired_count                      = 2
  task_definition                    = aws_ecs_task_definition.nlp_td_fe.arn

  load_balancer {
    target_group_arn = aws_lb_target_group.nlp_lb_tg_fe.arn # Referencing our target group
    container_name   = aws_ecs_task_definition.nlp_td_fe.family
    container_port   = 80 # Specifying the container port
  }


  network_configuration {
    assign_public_ip = true
    security_groups  = [aws_security_group.nlp_service_sg_fe.id]
    subnets          = [aws_default_subnet.nlp_default_sn1_fe.id, aws_default_subnet.nlp_default_sn2_fe.id]
  }
}

resource "aws_ecs_task_definition" "nlp_td_fe" {
  container_definitions = jsonencode([
    {
      name         = "app-nlp-fe"
      image        = aws_ecr_repository.nlp_repo_fe.repository_url
      cpu          = 256
      memory       = 512
      essential    = true
      portMappings = [
        {
          containerPort = 80
          hostPort      = 80
        }
      ]
      environment = [
        {
          name = "REACT_APP_API_URL"
          value = "http://54.225.22.6:800000/api"
        }
      ]
    }
  ])
  family                   = "app-nlp-fe"
  requires_compatibilities = ["FARGATE"]

  cpu                = "256"
  memory             = "512"
  network_mode       = "awsvpc"
  task_role_arn      = "arn:aws:iam::473233792149:role/ecsTaskExecutionRole"
  execution_role_arn = "arn:aws:iam::473233792149:role/ecsTaskExecutionRole"
}