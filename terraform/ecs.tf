resource "aws_ecs_cluster" "nlp_cluster_fe" {
  name = "app-nlp-cluster-fe"
}

resource "aws_ecs_service" "nlp_service_fe" {
  name = "app-nlp-service-fe"
  cluster                = aws_ecs_cluster.nlp_cluster_fe.arn
  launch_type            = "FARGATE"
  desired_count                      = 1
  task_definition                    = aws_ecs_task_definition.nlp_td_fe.arn

  load_balancer {
    target_group_arn = aws_lb_target_group.nlp_lb_tg_fe.id
    container_name   = aws_ecs_task_definition.nlp_td_fe.family
    container_port   = 80
  }

  network_configuration {
    assign_public_ip = true
    security_groups  = [aws_security_group.nlp_service_sg_fe.id]
    subnets          = [aws_subnet.nlp_sn1_fe.id, aws_subnet.nlp_sn2_fe.id]
  }
}

data "aws_alb" "nlp_alb_be" {
  name = "app-nlp-alb-be"
}

resource "aws_ecs_task_definition" "nlp_td_fe" {
  container_definitions = jsonencode([
    {
      name         = "app-nlp-fe"
      image        = aws_ecr_repository.nlp_repo_fe.repository_url
      cpu          = 1024
      memory       = 2048
      essential    = true
      portMappings = [
        {
          containerPort = 80
          hostPort      = 80
        }
      ]
      logConfiguration = {
        logDriver = "awslogs"
        options   = {
          "awslogs-create-group": "true",
          "awslogs-group"  = "app-nlp-log-fe"
          "awslogs-region" = "us-east-1"
          "awslogs-stream-prefix" = "app-nlp-log-fe"
        }
      }
      environment = [
        {
          name = "REACT_APP_API_URL"
          value = "https://api.summarq.com"
        },
        {
          name = "REACT_APP_GA_TRACKING_CODE"
          value = var.REACT_APP_GA_TRACKING_CODE
        },
      ]
    }
  ])
  family                   = "app-nlp-fe"
  requires_compatibilities = ["FARGATE"]

  cpu                = "1024"
  memory             = "2048"
  network_mode       = "awsvpc"
  task_role_arn      = "arn:aws:iam::687701412464:role/ecsTaskExecutionRole"
  execution_role_arn = "arn:aws:iam::687701412464:role/ecsTaskExecutionRole"
}