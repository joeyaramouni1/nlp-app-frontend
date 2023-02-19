resource "aws_alb" "nlp_alb_fe" {
  name               = "app-nlp-alb-fe"
  load_balancer_type = "application"
  subnets = [aws_default_subnet.nlp_default_sn1_fe.id, aws_default_subnet.nlp_default_sn2_fe.id]
  # Referencing the security group
  security_groups = [aws_security_group.nlp_lb_sg_fe.id]
}

# Creating a security group for the load balancer:
resource "aws_security_group" "nlp_lb_sg_fe" {
  name = "app-nlp-lb-sg-fe"
  vpc_id = aws_default_vpc.nlp_default_vpc_fe.id
  ingress {
    from_port   = 8000 # Allowing traffic in from port 8000
    to_port     = 8000
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"] # Allowing traffic in from all sources
  }

  egress {
    from_port   = 0 # Allowing any incoming port
    to_port     = 0 # Allowing any outgoing port
    protocol    = "-1" # Allowing any outgoing protocol 
    cidr_blocks = ["0.0.0.0/0"] # Allowing traffic out to all IP addresses
  }
}

resource "aws_lb_target_group" "nlp_lb_tg_fe" {
  name        = "app-nlp-lb-tg-fe"
  port        = 8000
  protocol    = "HTTP"
  target_type = "ip"
  vpc_id      = aws_default_vpc.nlp_default_vpc_fe.id # Referencing the default VPC

  health_check {
    healthy_threshold = "2"
    unhealthy_threshold = "6"
    interval = "30"
    matcher = "200,301,302"
    path = "/"
    protocol = "HTTP"
    timeout = "5"
   }
}

resource "aws_lb_listener" "nlp_lb_listener_fe" {
  load_balancer_arn = aws_alb.nlp_alb_fe.arn # Referencing our load balancer
  port              = "8000"
  protocol          = "HTTP"
  default_action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.nlp_lb_tg_fe.arn # Referencing our tagrte group
  }
}