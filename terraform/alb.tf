resource "aws_alb" "nlp_alb_fe" {
  name               = "app-nlp-alb-fe"
  load_balancer_type = "application"
  subnets = [aws_subnet.nlp_sn1_fe.id, aws_subnet.nlp_sn2_fe.id]
  security_groups = [aws_security_group.nlp_lb_sg_fe.id]
}

resource "aws_security_group" "nlp_lb_sg_fe" {
  vpc_id = aws_vpc.nlp_vpc_fe.id
  name = "app-nlp-lb-sg-fe"
  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_lb_target_group" "nlp_lb_tg_fe" {
  name        = "app-nlp-lb-tg-fe"
  port        = 80
  protocol    = "HTTP"
  target_type = "ip"
  vpc_id      = aws_vpc.nlp_vpc_fe.id
  health_check {
    path               = "/health"
    port               = "traffic-port"
    protocol           = "HTTP"
    matcher            = "200"
    interval           = 30
    timeout            = 5
    healthy_threshold  = 2
    unhealthy_threshold = 2
  }
}

resource "aws_lb_listener" "nlp_lb_listener_http_fe" {
  load_balancer_arn = aws_alb.nlp_alb_fe.arn
  port              = "80"
  protocol          = "HTTP"
  default_action {
    type             = "redirect"
    redirect {
      port        = "443"
      protocol    = "HTTPS"
      status_code = "HTTP_301"
    }
  }
}

resource "aws_lb_listener" "nlp_lb_listener_https_fe" {
  load_balancer_arn = aws_alb.nlp_alb_fe.arn
  port              = "443"
  protocol          = "HTTPS"
  ssl_policy        = "ELBSecurityPolicy-2016-08"
  certificate_arn   = "arn:aws:acm:us-east-1:473233792149:certificate/90d5fa1a-edca-4006-bc41-43e7b7dd1886"
  default_action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.nlp_lb_tg_fe.arn
  }
}